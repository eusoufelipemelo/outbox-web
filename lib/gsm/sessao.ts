import "server-only";
import { createHash, randomBytes, randomInt, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { acessoValido, apagarSessao, criarSessao, membroDaSessao, type Membro } from "./banco";

export const COOKIE_SESSAO = "gsm_sessao";
/** A sessão dura 180 dias (ou até o fim do acesso, o que vier antes). */
const DURACAO_SESSAO_MS = 180 * 864e5;
/** O código vale 15 minutos e aceita 5 tentativas. */
export const VALIDADE_CODIGO_MS = 15 * 60 * 1000;
export const MAX_TENTATIVAS = 5;

export const hash = (valor: string) => createHash("sha256").update(valor).digest("hex");

export function gerarCodigo() {
  return String(randomInt(0, 1_000_000)).padStart(6, "0");
}

/** Hash do código amarrado ao e-mail: o mesmo código não serve para outra pessoa. */
export const hashCodigo = (email: string, codigo: string) => hash(`${email}:${codigo}`);

export function mesmoHash(a: string, b: string) {
  const x = Buffer.from(a, "hex");
  const y = Buffer.from(b, "hex");
  return x.length === y.length && timingSafeEqual(x, y);
}

/** Abre a sessão do membro e grava o cookie. Use em Route Handler. */
export async function abrirSessao(membro: Membro) {
  const token = randomBytes(32).toString("base64url");
  const fim = Math.min(Date.now() + DURACAO_SESSAO_MS, new Date(membro.acesso_ate).getTime());
  await criarSessao(hash(token), membro.id, new Date(fim).toISOString());
  const jar = await cookies();
  jar.set(COOKIE_SESSAO, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: new Date(fim),
  });
}

export async function fecharSessao() {
  const jar = await cookies();
  const token = jar.get(COOKIE_SESSAO)?.value;
  if (token) await apagarSessao(hash(token));
  jar.delete(COOKIE_SESSAO);
}

/** O membro logado, com acesso válido, ou null. */
export async function membroAtual(): Promise<Membro | null> {
  const jar = await cookies();
  const token = jar.get(COOKIE_SESSAO)?.value;
  if (!token || token.length > 100) return null;
  try {
    const m = await membroDaSessao(hash(token));
    return acessoValido(m) ? m : null;
  } catch {
    return null;
  }
}
