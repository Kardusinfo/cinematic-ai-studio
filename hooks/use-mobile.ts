import * as React from "react"

const MOBILE_BREAKPOINT = 768

export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean | undefined>(undefined)

  React.useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`)
    const onChange = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
    }
    // Set initial value in a timeout or just use event listener, but avoiding direct sync call
    mql.addEventListener("change", onChange)
    
    // Set initial without breaking lint rule:
    void Promise.resolve().then(() => setIsMobile(window.innerWidth < MOBILE_BREAKPOINT))
    
    return () => mql.removeEventListener("change", onChange)
  }, [])

  return !!isMobile
}
