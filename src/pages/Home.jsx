export default function Home() {
  return (
    <>
      <main>
        <section
          aria-labelledby="hero-heading"
          className="relative overflow-hidden bg-midnight-green lg:px-16 xl:px-56 pt-24"
        >
          <img
            src="/assets/bg-pattern-home-1.svg"
            alt=""
            aria-hidden="true"
            className="hidden lg:block lg:absolute lg:-left-26 lg:top-16 pointer-events-none select-none"
          />

          <div className="text-myWhite flex flex-col items-center text-center px-5 lg:flex-row lg:justify-between lg:items-stretch xl:gap-x-3">
            <div className="lg:w-[50%]">
              <h1
                id="hero-heading"
                className="text-6xl lg:text-7xl xl:text-8xl font-bold py-10 lg:text-left lg:py-0"
              >
                Find the <br /> best
                <span className="text-light-coral"> talent</span>
              </h1>
            </div>
            <div className="lg:w-[50%] text-center lg:text-left lg:flex lg:flex-col lg:justify-between">
              <hr
                aria-hidden="true"
                className="border-3 border-rapture-blue w-16 max-lg:hidden"
              />
              <p className="leading-9 lg:leading-normal text-center font-semibold md:max-w-4xl md:px-16 lg:px-0 lg:text-left lg:text-lg">
                Finding the right people and building high performing teams can
                be hard. Most companies aren't tapping into the abundance of
                global talent. We're about to change that.
              </p>
            </div>
          </div>

          <div className="px-4 mt-32">
            <img
              src="/assets/bg-pattern-home-2.svg"
              alt=""
              aria-hidden="true"
              className="w-full h-auto md:w-75 md:h-auto md:ml-auto"
            />
          </div>
        </section>

        <section
          aria-labelledby="features-heading"
          className="relative overflow-hidden bg-dark-green text-myWhite px-6 py-16 sm:px-12 md:px-16 md:py-24 xl:px-56 "
        >
          <div className="relative z-10 md:grid lg:grid-cols-2 lg:gap-16 lg:items-start">
            <div className="flex gap-4">
              <div>
                <hr
                  aria-hidden="true"
                  className="w-12 h-1 bg-light-coral border-0 mb-6"
                />
                <h2
                  id="features-heading"
                  className="text-[32px] font-bold leading-[1.1] md:text-4xl lg:text-5xl md:max-w-md"
                >
                  Build &amp; manage distributed teams like no one else.
                </h2>
              </div>

              <img
                src="/assets/bg-pattern-home-3.svg"
                alt=""
                aria-hidden="true"
                className="lg:hidden pointer-events-none select-none w-52 h-52 -mt-16 -mr-26 ml-auto"
              />
            </div>

            <div className="mt-14 flex flex-col gap-5 md:gap-3 lg:gap-10 lg:mt-0">
              <div className="flex flex-col items-center text-center sm:flex-row sm:text-left sm:items-start gap-x-5">
                <img
                  src="/assets/icon-person.svg"
                  alt=""
                  aria-hidden="true"
                  className="w-18 h-18 shrink-0"
                />
                <div>
                  <h3 className="text-light-coral text-lg font-bold mt-4 md:mt-0 mb-2">
                    Experienced Individuals
                  </h3>
                  <p className="text-sm leading-relaxed max-w-sm">
                    Our network is made up of highly experienced professionals
                    who are passionate about what they do.
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-center text-center sm:flex-row sm:text-left sm:items-start gap-x-5">
                <img
                  src="/assets/icon-cog.svg"
                  alt=""
                  aria-hidden="true"
                  className="w-18 h-18 shrink-0"
                />
                <div>
                  <h3 className="text-light-coral text-lg font-bold mt-4 md:mt-0 mb-2">
                    Easy to Implement
                  </h3>
                  <p className="text-sm leading-relaxed max-w-sm">
                    Our processes have been refined over years of implementation
                    meaning our teams always deliver.
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-center text-center sm:flex-row sm:text-left sm:items-start gap-x-5">
                <img
                  src="/assets/icon-chart.svg"
                  alt=""
                  aria-hidden="true"
                  className="w-18 h-18 shrink-0"
                />
                <div>
                  <h3 className="text-light-coral text-lg font-bold mt-4 md:mt-0 mb-2">
                    Enhanced Productivity
                  </h3>
                  <p className="text-sm leading-relaxed max-w-sm">
                    Our customized platform with in-built analytics helps you
                    manage your distributed teams.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <img
            src="/assets/bg-pattern-home-3.svg"
            alt=""
            aria-hidden="true"
            className="hidden lg:block md:absolute md:bottom-0 md:-right-26 pointer-events-none select-none w-52 h-52"
          />
        </section>

        <section
          aria-labelledby="testimonials-heading"
          className="relative overflow-hidden bg-deep-Jungle-green text-myWhite"
        >
          <img
            src="/assets/bg-pattern-home-4-about-3.svg"
            alt=""
            aria-hidden="true"
            className="mr-auto"
          />

          <div className="px-8 mt-14 mb-7 md:px-32">
            <div className="mb-16 flex justify-center items-center">
              <h2
                id="testimonials-heading"
                className="text-myWhite text-4xl max-w-4xl text-center font-bold"
              >
                Delivering real results for top companies. Some of our{" "}
                <span className="text-rapture-blue">success stories.</span>
              </h2>
            </div>

            <div className="mt-14 flex flex-col gap-12 lg:grid lg:grid-cols-3 lg:gap-8 lg:items-start">
              <figure className="flex flex-col items-center text-center space-y-6 justify-center">
                <blockquote className="leading-9 font-semibold md:leading-normal">
                  "The team perfectly fit the specialized skill set required.
                  They focused on the most essential features helping us launch
                  the platform eight months faster than planned."
                </blockquote>
                <figcaption className="mt-6">
                  <h3 className="font-bold text-2xl mb-3">Kady Baker</h3>
                  <span className="italic">Product Manager at Bookmark</span>
                </figcaption>
                <img
                  src="/assets/avatar-kady.jpg"
                  alt="Kady Baker"
                  className="w-24 h-24 rounded-full border-3 border-myWhite"
                />
              </figure>

              <figure className="flex flex-col items-center text-center space-y-6 justify-center">
                <blockquote className="leading-9 font-semibold md:leading-normal">
                  “We needed to automate our entire onboarding process. The team
                  came in and built out the whole journey. Since going live,
                  user retention has gone through the roof!”
                </blockquote>
                <figcaption className="mt-6">
                  <h3 className="font-bold text-2xl mb-3">Aiysha Reese</h3>
                  <span className="italic">Founder of Manage</span>
                </figcaption>
                <img
                  src="/assets/avatar-aiysha.jpg"
                  alt="Aiysha Reese"
                  className="w-24 h-24 rounded-full border-3 border-myWhite"
                />
              </figure>

              <figure className="flex flex-col items-center text-center space-y-6 justify-center">
                <blockquote className="leading-9 font-semibold md:leading-normal">
                  “Amazing. Our team helped us build an app that delivered a new
                  experience for hiring a physio. The launch was an instant
                  success and we’ve already received rave reviews.”
                </blockquote>
                <figcaption className="mt-6">
                  <h3 className="font-bold text-2xl mb-3">Arthur Clarke</h3>
                  <span className="italic">Co-founder of MyPhysio</span>
                </figcaption>
                <img
                  src="/assets/avatar-arthur.jpg"
                  alt="Arthur Clarke"
                  className="w-24 h-24 rounded-full border-3 border-myWhite"
                />
              </figure>
            </div>
          </div>

          <img
            src="/assets/bg-pattern-home-5.svg"
            alt=""
            aria-hidden="true"
            className="ml-auto"
          />
        </section>
      </main>
    </>
  );
}