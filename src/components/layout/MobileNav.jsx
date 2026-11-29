import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function MobileNav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function openMenu() {
    setIsMenuOpen((prev) => !prev);
  }

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === "Escape" && isMenuOpen) {
        setIsMenuOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  return (
    <>
      <header className="block sticky top-0 z-40  md:hidden bg-midnight-green p-6 sm:p-16">
        <div className="flex justify-between items-center">
          <div>
            <Link
              to="/"
              className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rapture-blue"
            >
              <img src="/assets/logo.svg" alt="myTeam home" />
            </Link>
          </div>

          <div className="md:hidden">
            <button
              id="menu-btn"
              type="button"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-controls="mobile-menu"
              aria-expanded={isMenuOpen}
              onClick={openMenu}
              className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rapture-blue"
            >
              <img
                src={
                  isMenuOpen
                    ? "/assets/icon-close.svg"
                    : "/assets/icon-hamburger.svg"
                }
                alt=""
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        <nav
          id="mobile-menu"
          aria-label="Mobile navigation"
          aria-hidden={!isMenuOpen}
          inert={!isMenuOpen}
          className={`grid transition-all duration-300 ease-in-out motion-reduce:transition-none ${
            isMenuOpen
              ? "grid-rows-[1fr] opacity-100 mt-6"
              : "grid-rows-[0fr] opacity-0 mt-0"
          }`}
        >
          <div className="overflow-hidden">
            <div className="flex flex-col gap-5 text-myWhite pb-4">
              <Link
                to="/"
                tabIndex={isMenuOpen ? 0 : -1}
                onClick={() => setIsMenuOpen(false)}
                className="border rounded-md p-3 hover:text-light-coral focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rapture-blue"
              >
                HOME
              </Link>
              <Link
                to="/about"
                tabIndex={isMenuOpen ? 0 : -1}
                onClick={() => setIsMenuOpen(false)}
                className="border rounded-md p-3 hover:text-light-coral focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rapture-blue"
              >
                ABOUT
              </Link>
              <Link
                to="/contact"
                tabIndex={isMenuOpen ? 0 : -1}
                onClick={() => setIsMenuOpen(false)}
                className="border rounded-md p-3 hover:text-light-coral focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rapture-blue"
              >
                CONTACT
              </Link>
            </div>
          </div>
        </nav>
      </header>
    </>
  );
}