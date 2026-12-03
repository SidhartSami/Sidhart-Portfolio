export function ChanhDaiMark(props: React.ComponentProps<"svg">) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 576 448"
      aria-hidden
      {...props}
    >
      <path
        fill="currentColor"
        d="M64 0h192v64h-192ZM0 64h64v128h-64ZM64 192h128v64h-128ZM192 256h64v128h-64ZM0 384h192v64h-192ZM384 0h192v64h-192ZM320 64h64v128h-64ZM384 192h128v64h-128ZM512 256h64v128h-64ZM320 384h192v64h-192Z"
      />
    </svg>
  )
}

export function getMarkSVG() {
  return `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 288 224"><path fill="currentColor" d="M32 0h96v32h-96ZM0 32h32v64h-32ZM32 96h64v32h-64ZM96 128h32v64h-32ZM0 192h96v32h-96ZM192 0h96v32h-96ZM160 32h32v64h-32ZM192 96h64v32h-64ZM256 128h32v64h-32ZM160 192h96v32h-96Z"/></svg>`
}
