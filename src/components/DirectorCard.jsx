import { useState } from "react";
export default function DirectorCard({ name, role, avatar, quote }) {
  const [isOpen, setIsOpen] = useState(false);
  function handleOpen() {
    setIsOpen((prev) => !prev);
  }

  const openCard = (
    <>
      <h3 className="text-rapture-blue font-bold text-xl">{name}</h3>
      <blockquote className="px-10">{quote}</blockquote>
      <div className="flex items-start gap-x-4">
        <a
          href="#twitter"
          aria-label={`${name}'s Twitter`}
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rapture-blue"
        >
          <img src="/assets/icon-twitter.svg" alt="" aria-hidden="true" />
        </a>
        <a
          href="#linkedin"
          aria-label={`${name}'s LinkedIn`}
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rapture-blue"
        >
          <img src="/assets/icon-linkedin.svg" alt="" aria-hidden="true" />
        </a>
      </div>
    </>
  );

  const closedCard = (
    <>
      <img
        src={avatar}
        alt={name}
        className="w-26 h-26 rounded-full border-3 border-rapture-blue"
      />
      <div className="">
        <h3 className="font-bold text-2xl text-rapture-blue">{name}</h3>
        <span className="italic">{role}</span>
      </div>
    </>
  );

  return (
    <>
      <article
        className={`relative transition-transform ease-in-out duration-300 motion-reduce:transition-none h-75 rounded-md px-5 py-10 flex flex-col items-center text-center space-y-6 justify-center ${isOpen ? "bg-sacramento-State-Green" : "bg-dark-green"}`}
      >
        {isOpen ? openCard : closedCard}
        <button
          type="button"
          onClick={handleOpen}
          aria-expanded={isOpen}
          aria-label={isOpen ? `Hide ${name}'s quote` : `Show ${name}'s quote`}
          className={`p-3 cursor-pointer border-2 outline-3 outline-dotted outline-rapture-blue outline-offset-3 rounded-full w-14 h-14 flex justify-center items-center transition-transform ease-in-out duration-300 motion-reduce:transition-none focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-myWhite absolute -bottom-6 ${isOpen ? "bg-rapture-blue rotate-45" : "bg-light-coral -rotate-45"}`}
        >
          <img src="/assets/icon-cross.svg" alt="" aria-hidden="true" />
        </button>
      </article>
    </>
  );
}