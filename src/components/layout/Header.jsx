import { Link } from "react-router-dom";
import MobileNav from "./MobileNav";

export default function Header() {
  return (
    <>
      <MobileNav />
      <header className="hidden sticky top-0 z-40 md:block bg-midnight-green h-48 md:h-32 md:px-16 lg:px-24 xl:px-64 py-24">
        <nav
          aria-label="Primary navigation"
          className="flex justify-between items-center w-full text-myWhite"
        >
          <div className="flex items-center gap-10">
            <div>
              <Link
                to="/"
                className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rapture-blue"
              >
                <img src="/assets/logo.svg" alt="myTeam home" />
              </Link>
            </div>

            <div className="flex items-center gap-8">
              <Link
                to="/"
                className="font-semibold hover:text-light-coral focus:text-light-coral focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rapture-blue"
              >
                home
              </Link>
              <Link
                to="/about"
                className="font-semibold hover:text-light-coral focus:text-light-coral focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rapture-blue"
              >
                about
              </Link>
            </div>
          </div>

          <div>
            <Link
              to="/contact"
              className="w-fit rounded-full border-2 border-myWhite text-myWhite bg-midnight-green font-semibold px-8 py-3 hover:bg-myWhite hover:text-midnight-green transition-colors motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rapture-blue"
            >
              contact us
            </Link>
          </div>
        </nav>
      </header>
    </>
  );
}