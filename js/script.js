"usestrict"
function windowLoaded() {
  //===================================
  function actions(e) {
    const el = e.target

    if (el.closest(".header__burger")) {
      const headerBurger = document.querySelector(".header__burger")
      const headerNav = document.querySelector(".header__nav")
      headerBurger.classList.toggle("active")
      headerNav.classList.toggle("active")
      document.body.classList.toggle("active")
    }
  }
  addEventListener("click", actions)

  //===========================================================

  function handleScreenChange(e) {
    const screenWidth = window.innerWidth
    const screenHeight = window.innerHeight
    // if (screenWidth <= 767.98)
  }
  handleScreenChange()
  window.addEventListener("resize", handleScreenChange)
}
addEventListener("load", windowLoaded)
