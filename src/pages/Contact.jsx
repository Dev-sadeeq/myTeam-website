import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    title: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  }

  function handleSubmit(e) {
    e.preventDefault();

    const newErrors = {};

    if (formData.name.trim() === "") {
      newErrors.name = "This field is required";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters";
    }

    if (formData.email.trim() === "") {
      newErrors.email = "This field is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please use a valid email address";
    }

    if (formData.message.trim() === "") {
      newErrors.message = "This field is required";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setIsSubmitted(true);

      setFormData({
        name: "",
        email: "",
        company: "",
        title: "",
        message: "",
      });

      setErrors({});
    }
  }

  function handleNewMessage() {
    setIsSubmitted(false);
  }

  return (
    <>
      <main>
        <section
          aria-labelledby="contact-heading"
          className="relative overflow-hidden bg-midnight-green text-myWhite"
        >
          <img
            src="/assets/bg-pattern-about-2-contact-1.svg"
            alt=""
            aria-hidden="true"
            className="mr-auto -ml-24 max-sm:hidden -mb-32 lg:mb-4"
          />

          <div className="px-8 space-y-10 lg:flex lg:justify-between lg:items-start md:px-16 lg:px-10 xl:px-54 xl:gap-4">
            <div>
              <div className="mt-12 lg:mt-0 lg:w-[50%]">
                <div className="flex flex-col justify-center items-center gap-y-4 lg:items-start">
                  <h1
                    id="contact-heading"
                    className="text-myWhite text-5xl max-w-4xl text-center font-bold lg:text-left"
                  >
                    Contact
                  </h1>

                  <h2 className="text-light-coral text-4xl font-semibold">
                    Ask us about
                  </h2>
                </div>
              </div>

              <ul className="flex flex-col items-start gap-4 mt-10">
                <li className="flex text-left items-center gap-x-5">
                  <div>
                    <img
                      src="/assets/icon-person.svg"
                      alt=""
                      aria-hidden="true"
                      className="w-18 h-18 shrink-0"
                    />
                  </div>

                  <div>
                    <p className="text-lg font-semibold leading-relaxed">
                      The quality of our talent network
                    </p>
                  </div>
                </li>

                <li className="flex text-left items-center gap-x-5">
                  <div>
                    <img
                      src="/assets/icon-cog.svg"
                      alt=""
                      aria-hidden="true"
                      className="w-18 h-18 shrink-0"
                    />
                  </div>

                  <div>
                    <p className="text-lg font-semibold leading-relaxed">
                      Usage & implementation of our software
                    </p>
                  </div>
                </li>

                <li className="flex text-left items-center gap-x-5">
                  <div>
                    <img
                      src="/assets/icon-chart.svg"
                      alt=""
                      aria-hidden="true"
                      className="w-18 h-18 shrink-0"
                    />
                  </div>

                  <div>
                    <p className="text-lg font-semibold leading-relaxed max-w-sm">
                      How we help drive innovation
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="lg:w-[50%]">
              {isSubmitted ? (
                <div role="status" aria-live="polite" className="space-y-5">
                  <p className="text-lg font-semibold">
                    Thanks for contacting us. We'll be in touch soon.
                  </p>

                  <button
                    type="button"
                    onClick={handleNewMessage}
                    className="cursor-pointer border py-3 px-7 rounded-3xl bg-myWhite text-dark-green font-semibold outline-3 outline-dotted outline-myWhite outline-offset-3 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rapture-blue"
                  >
                    Send another message
                  </button>

                  <img
                    src="/assets/image.png"
                    alt=""
                    aria-hidden="true"
                    className="rounded-xl mt-7"
                  />
                </div>
              ) : (
                <form
                  aria-label="Contact form"
                  noValidate
                  onSubmit={handleSubmit}
                  className="space-y-3"
                >
                  <div>
                    <label className="sr-only" htmlFor="name">
                      Name
                    </label>

                    <input
                      type="text"
                      name="name"
                      id="name"
                      autoComplete="name"
                      required
                      aria-required="true"
                      minLength={2}
                      maxLength={50}
                      placeholder="Name"
                      className={`w-full border-b p-4 mb-2 outline-0 focus:border-2 focus:border-dotted ${
                        errors.name ? "border-b-red-500" : ""
                      }`}
                      value={formData.name}
                      onChange={handleChange}
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? "name-error" : undefined}
                    />

                    {errors.name && (
                      <p
                        id="name-error"
                        role="alert"
                        className="text-light-coral italic"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="sr-only" htmlFor="email">
                      Email
                    </label>

                    <input
                      type="email"
                      name="email"
                      id="email"
                      autoComplete="email"
                      required
                      aria-required="true"
                      maxLength={254}
                      placeholder="Email address"
                      className={`w-full border-b p-4 mb-2 outline-0 focus:border-2 focus:border-dotted ${
                        errors.email ? "border-b-red-500" : ""
                      }`}
                      value={formData.email}
                      onChange={handleChange}
                      aria-invalid={!!errors.email}
                      aria-describedby={
                        errors.email ? "email-error" : undefined
                      }
                    />

                    {errors.email && (
                      <p
                        id="email-error"
                        role="alert"
                        className="text-light-coral italic"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="sr-only" htmlFor="company">
                      Company
                    </label>

                    <input
                      type="text"
                      name="company"
                      id="company"
                      autoComplete="organization"
                      maxLength={100}
                      placeholder="Company"
                      className="w-full border-b p-4 mb-2 outline-0 focus:border-2 focus:border-dotted"
                      value={formData.company}
                      onChange={handleChange}
                    />
                  </div>

                  <div>
                    <label className="sr-only" htmlFor="title">
                      Title
                    </label>

                    <input
                      type="text"
                      name="title"
                      id="title"
                      autoComplete="organization-title"
                      maxLength={100}
                      placeholder="Title"
                      className="w-full border-b p-4 mb-2 outline-0 focus:border-2 focus:border-dotted"
                      value={formData.title}
                      onChange={handleChange}
                    />
                  </div>

                  <div>
                    <label className="sr-only" htmlFor="message">
                      Message
                    </label>

                    <textarea
                      name="message"
                      id="message"
                      required
                      aria-required="true"
                      minLength={10}
                      maxLength={1000}
                      placeholder="message"
                      className={`w-full border-b p-4 mb-2 outline-0 focus:border-2 focus:border-dotted ${
                        errors.message ? "border-b-red-500" : ""
                      }`}
                      value={formData.message}
                      onChange={handleChange}
                      aria-invalid={!!errors.message}
                      aria-describedby={
                        errors.message ? "message-error" : undefined
                      }
                    />

                    {errors.message && (
                      <p
                        id="message-error"
                        role="alert"
                        className="text-light-coral italic mb-4"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    className="cursor-pointer border py-3 px-7 rounded-3xl bg-myWhite text-dark-green font-semibold outline-3 outline-dotted outline-myWhite outline-offset-3 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rapture-blue"
                    type="submit"
                  >
                    submit
                  </button>
                </form>
              )}
            </div>
          </div>

          <img
            src="/assets/bg-pattern-contact-2.svg"
            alt=""
            aria-hidden="true"
            className="ml-auto -mr-24"
          />
        </section>
      </main>
    </>
  );
}