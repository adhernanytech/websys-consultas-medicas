<<<<<<< HEAD
import { useEffect } from "react"
import { useLocation } from "react-router-dom"

function ScrollToTop() {

  const { pathname } = useLocation()

  useEffect(() => {

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant"
    })

  }, [pathname])

  return null
}

=======
import { useEffect } from "react"
import { useLocation } from "react-router-dom"

function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const elemento = document.getElementById(hash.slice(1))
      if (elemento) {
        elemento.scrollIntoView({ behavior: "smooth" })
        return
      }
    }

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant"
    })
  }, [pathname, hash])

  return null
}

>>>>>>> 8c48ac4 (melhorias no front e back)
export default ScrollToTop