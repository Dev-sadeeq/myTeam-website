import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <>
      <footer>
        <section
          aria-labelledby="cta-heading"
          className="relative overflow-hidden bg-light-coral px-6 py-20 text-center flex flex-col items-center gap-y-6 md:flex-row md:justify-between md:text-left md:px-24 lg:px-40"
        >
          <h2
            id="cta-heading"
            className="text-[32px] md:text-3xl lg:text-4xl font-bold text-dark-green leading-tight"
          >
            Ready to get started?
          </h2>

          <Link
            to="/contact"
            className="w-fit rounded-full border-2 border-myWhite text-myWhite bg-midnight-green font-semibold px-8 py-3 hover:bg-myWhite hover:text-midnight-green transition-colors motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dark-green"
          >
            contact us
          </Link>

          <img
            src="/assets/bg-pattern-home-6-about-5.svg"
            alt=""
            aria-hidden="true"
            className="pointer-events-none select-none absolute bottom-0 left-0 w-48"
          />
        </section>

        <div className="bg-dark-green px-6 py-16 md:px-14 lg:px-32 lg:py-12">
          <div className="grid grid-cols-1 justify-items-center text-center gap-y-8 md:grid-cols-2 md:justify-items-stretch md:text-left lg:grid-cols-[auto_1fr_auto] lg:gap-x-16 lg:gap-y-4">
            <div className="flex flex-col items-center gap-y-6 md:items-start lg:row-span-2">
              <Link
                to="/"
                className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rapture-blue"
              >
                <img src="/assets/logo.svg" alt="myTeam home" />
              </Link>
              <nav
                aria-label="Footer navigation"
                className="flex gap-x-7 text-myWhite text-lg font-semibold"
              >
                <Link
                  to="/"
                  className="hover:text-light-coral focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rapture-blue"
                >
                  home
                </Link>
                <Link
                  to="/about"
                  className="hover:text-light-coral focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rapture-blue"
                >
                  about
                </Link>
              </nav>
            </div>

            <address className="not-italic text-myWhite/80 font-semibold text-base leading-relaxed md:text-right lg:text-left lg:row-span-2">
              <p>987 Hillcrest Lane</p>
              <p>Irvine, CA</p>
              <p>California 92714</p>
              <p>
                Call Us :{" "}
                <a
                  href="tel:949-833-7432"
                  className="hover:text-light-coral focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rapture-blue"
                >
                  949-833-7432
                </a>
              </p>
            </address>

            <div className="flex gap-x-4 items-center md:mt-6 lg:mt-0 lg:justify-end lg:self-start">
              <a
                href="#facebook"
                aria-label="Facebook"
                className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rapture-blue"
              >
                <img src="/assets/icon-facebook.svg" alt="" aria-hidden="true" />
              </a>
              <a
                href="#pinterest"
                aria-label="Pinterest"
                className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rapture-blue"
              >
                <img src="/assets/icon-pinterest.svg" alt="" aria-hidden="true" />
              </a>
              <a
                href="#twitter"
                aria-label="Twitter"
                className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rapture-blue"
              >
                <img src="/assets/icon-twitter.svg" alt="" aria-hidden="true" />
              </a>
            </div>

            <p className="text-myWhite/80 text-sm md:text-right md:mt-6 lg:mt-0 lg:col-start-3 lg:row-start-2 lg:self-end">
              Copyright 2024. All Rights Reserved.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}