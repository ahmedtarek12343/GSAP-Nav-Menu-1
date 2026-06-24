import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import "./App.css";
import CustomEase from "gsap/src/CustomEase";
import SplitText from "gsap/src/SplitText";
import ScrollTrigger from "gsap/src/ScrollTrigger";
import { SlowMo } from "gsap/all";
import { RoughEase } from "gsap/all";
import { useRef, useState } from "react";
gsap.registerPlugin(SplitText, CustomEase, ScrollTrigger, SlowMo, RoughEase);

CustomEase.create("hop", "0.9,0,0.1,1");
CustomEase.create("glide", "0.8,0,0.2,1");
const App = () => {
  const [open, setOpen] = useState(false);
  const aniRef = useRef(null);
  const { contextSafe } = useGSAP(() => {
    gsap.set(".nav-item", { yPercent: -100 });
    const st1 = new SplitText(".social-item", { type: "chars", mask: "chars" });
    const st2 = new SplitText(".page-item", { type: "chars", mask: "chars" });
    const tl = gsap.timeline({
      paused: true,
    });

    tl.to(".nav-item", {
      yPercent: 0,
      stagger: 0.15,
      ease: "power1.out",
    })
      .from(
        st1.chars,
        {
          yPercent: 100,
          duration: 1,
          ease: "glide",
        },
        "<0.65",
      )
      .from(
        st2.chars,
        {
          yPercent: 100,
          duration: 1,
          ease: "glide",
        },
        "<",
      );
    aniRef.current = tl;

    return () => {
      st1.revert();
      st2.revert();
    };
  });

  const toggleAnimation = () => {
    if (open) {
      aniRef.current.reverse();
    } else {
      aniRef.current.play();
    }
    setOpen(!open);
  };
  return (
    <div className="text-white">
      <div
        className="navbar
   w-full container mx-auto px-5 flex justify-between items-center h-16 fixed top-0 left-1/2 -translate-x-1/2 z-50"
      >
        <div className="logo font-bold text-xl">LOGO</div>
        <div
          className="flex flex-col gap-1 cursor-pointer"
          onClick={toggleAnimation}
        >
          <div
            className="bar bg-white w-8 h-0.5 origin-center"
            style={{
              transform: open
                ? "rotate(45deg) translateY(4px)"
                : "rotate(0deg)",
              transition: "all 0.5s ease-in-out",
            }}
          ></div>
          <div
            className="bar bg-white w-8 h-0.5 origin-center"
            style={{
              transform: open
                ? "rotate(-45deg) translateY(-3.5px)"
                : "rotate(0deg)",
              transition: "all 0.5s ease-in-out",
            }}
          ></div>
        </div>
      </div>
      <div className="nav-item fixed top-0 w-full h-[70vh] md:h-[45vh] z-10">
        <div className="nav-item absolute inset-0 bg-green-600"></div>
        <div className="nav-item absolute inset-0 bg-green-400"></div>
        <div className="nav-item absolute inset-0 bg-green-900"></div>
        <div className="nav-item absolute inset-0 bg-green-600"></div>
        <div className="nav-item absolute inset-0 bg-green-900">
          <div className="container mx-auto px-5 py-20 flex flex-wrap gap-6 justify-between">
            <div className="flex flex-col gap-6">
              <div className="text-lg flex flex-col font-semibold">
                <p className="social-item hover:text-green-400 transition-colors">
                  Bluesky
                </p>
                <p className="social-item hover:text-green-400 transition-colors">
                  Instagram
                </p>
                <p className="social-item hover:text-green-400 transition-colors">
                  Behance
                </p>
                <p className="social-item hover:text-green-400 transition-colors">
                  YouTube
                </p>
                <p className="social-item hover:text-green-400 transition-colors">
                  TikTok
                </p>
              </div>
              <div className="text-sm flex flex-col font-semibold text-white/50">
                <p className="social-item hover:text-green-400 transition-colors">
                  Cookie policy
                </p>
                <p className="social-item hover:text-green-400 transition-colors">
                  Privacy policy
                </p>
                <p className="social-item hover:text-green-400 transition-colors">
                  Terms of use
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-2 text-5xl font-semibold">
              <p className="page-item hover:text-green-400 transition-colors">
                Home
              </p>
              <p className="page-item hover:text-green-400 transition-colors">
                About
              </p>
              <p className="page-item hover:text-green-400 transition-colors">
                Projects
              </p>
              <p className="page-item hover:text-green-400 transition-colors">
                Contact
              </p>
            </div>
            <div className="flex flex-col gap-2 text-xl font-bold">
              <p className="page-item hover:text-green-400 transition-colors">
                Playground
              </p>
              <p className="page-item hover:text-green-400 transition-colors">
                Contact
              </p>
              <p className="page-item hover:text-green-400 transition-colors">
                Download
              </p>
              <p className="page-item hover:text-green-400 transition-colors">
                0202 2001
              </p>
              <p className="page-item hover:text-green-400 transition-colors">
                hello@webbyfolio.com
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="h-dvh w-full text-white relative">
        {" "}
        <img
          src="/pexels-enginakyurt-5200063.jpg"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>
      <div className="h-dvh bg-black"></div>
    </div>
  );
};

export default App;
