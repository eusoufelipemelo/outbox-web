/** Leva a Google Sans até o aviso de cookies, que fica fora do bloco da página. */
export default function FonteCookies({ familia }: { familia: string }) {
  return <style>{`body{--gsm-font-body:${familia.replace(/[<>]/g, "")}}`}</style>;
}
