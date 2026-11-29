import DirectorCard from "../components/DirectorCard";
import { directors } from "../data/directors";

export default function About() {
  return (
    <>
      <main>
        <section
          aria-labelledby="about-hero-heading"
          className="relative overflow-hidden bg-midnight-green lg:px-10 xl:px-48 lg:py-24"
        >
          <div className="relative z-10 text-myWhite flex flex-col items-center text-center px-5 lg:flex-row lg:justify-between lg:items-center">
            <div className="w-full">
              <h1
                id="about-hero-heading"
                className="text-6xl font-bold py-10 lg:text-left lg:pl-7 lg:py-0"
              >
                About
              </h1>
            </div>
            <div className="w-full text-center lg:text-left sm:px-10">
              <hr
                aria-hidden="true"
                className="border-3 border-light-coral w-16 mb-14 max-lg:hidden"
              />
              <p className="leading-normal font-semibold md:max-w-4xl md:px-8 lg:pl-0 lg:pr-7">
                We help companies build dynamic teams made up of top global
                talent. Using our network of passionate professionals we drive
                innovation and deliver incredible outcomes. Talented, diverse
                teams shape the best products and experiences. We’ll bring those
                teams to you.
              </p>
            </div>
          </div>

          <div className="lg:mb-10">
            <img
              src="/assets/bg-pattern-about-1-mobile-nav-1.svg"
              alt=""
              aria-hidden="true"
              className="pointer-events-none select-none w-52 h-52 ml-auto -mt-12 max-sm:mt-3 max-sm:-mr-28 -mr-24 lg:ml-0 lg:mr-0 lg:absolute lg:bottom-6 lg:-right-26"
            />
          </div>
        </section>

        <section
          aria-labelledby="directors-heading"
          className="relative overflow-hidden bg-deep-Jungle-green text-myWhite"
        >
          <img
            src="/assets/bg-pattern-about-2-contact-1.svg"
            alt=""
            aria-hidden="true"
            className="mr-auto -ml-24"
          />

          <div className="px-8 mb-7 md:px-16 lg:px-10 xl:px-26">
            <div className="mb-16 flex justify-center items-center">
              <h2
                id="directors-heading"
                className="text-myWhite text-4xl max-w-4xl text-center font-bold"
              >
                Meet the directors
              </h2>
            </div>

            <div className="mt-14 grid grid-cols-1  md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-8 lg:items-start">
              {directors.map((director) => {
                return (
                  <DirectorCard
                    name={director.name}
                    key={director.id}
                    role={director.role}
                    avatar={director.avatar}
                    quote={director.quote}
                  />
                );
              })}
            </div>
          </div>

          <img
            src="/assets/bg-pattern-home-4-about-3.svg"
            alt=""
            aria-hidden="true"
            className="ml-auto"
          />
        </section>

        <section
          aria-labelledby="clients-heading"
          className="relative overflow-hidden bg-dark-green text-myWhite"
        >
          <img
            src="/assets/bg-pattern-about-4.svg"
            alt=""
            aria-hidden="true"
            className="mr-auto"
          />

          <div className="px-8 mb-7 md:px-16 lg:px-10 xl:px-26">
            <div className="flex justify-center items-start mb-18">
              <h2
                id="clients-heading"
                className="text-myWhite text-4xl max-w-4xl text-center font-bold"
              >
                Some of our clients
              </h2>
            </div>

            <ul className="mb-24 grid grid-cols-1 justify-items-center items-center gap-12 md:grid-cols-5 md:gap-8">
              <li>
                <img
                  src="/assets/logo-the-verge.png"
                  alt="The Verge"
                  className="h-6 w-auto lg:h-7"
                />
              </li>
              <li>
                <img
                  src="/assets/logo-jakarta-post.png"
                  alt="The Jakarta Post"
                  className="h-6 w-auto lg:h-7"
                />
              </li>
              <li>
                <img
                  src="/assets/logo-the-guardian.png"
                  alt="The Guardian"
                  className="h-6 w-auto lg:h-7"
                />
              </li>
              <li>
                <img
                  src="/assets/logo-tech-radar.png"
                  alt="TechRadar"
                  className="h-6 w-auto lg:h-7"
                />
              </li>
              <li>
                <img
                  src="/assets/logo-gadgets-now.png"
                  alt="Gadgets Now"
                  className="h-10 w-auto lg:h-11"
                />
              </li>
            </ul>
          </div>
        </section>
      </main>
    </>
  );
}