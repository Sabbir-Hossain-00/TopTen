"use client";
import { Typewriter } from "react-simple-typewriter";
import CountUp from "react-countup";
import Link from "next/link";

const Hero = () => {
  return (
    <section className="py-20">
      <div
        className={`grid lg:grid-cols-2 grid-cols-1  py-10 md:py-40 xl:py-40 md:px-30 px-3  gap-6  border-2  rounded-2xl bg-gradient-to-b from-gray-100 to-white border-white`}
      >
        <div className="flex flex-col justify-center items-start gap-4">
          <h1 className="text-2xl xl:text-4xl font-medium text-gray-800">
            Discover Your{" "}
            <span className="text-amber-500">
              <Typewriter
                words={["Products", "Deals", "Favorites", "Top Picks"]}
                loop={Infinity}
                delaySpeed={1000}
                cursor
                cursorStyle="_"
                typeSpeed={70}
                deleteSpeed={50}
              />
            </span>
          </h1>

          <p className="xl:text-lg text-base">
            Welcome to TopTen — your ultimate destination for the top products
            in every category. Browse, discover, and shop the best items, or add
            your own to share with the world. TopTen makes online shopping
            simple, secure, and enjoyable for everyone.
          </p>

          <div className="flex flex-col md:flex-row gap-4 text-sm xl:text-base font-medium mt-2">
            <div>
              <p className={`text-black`}>
                {" "}
                <CountUp
                  delay={0}
                  end={1200}
                  duration={5}
                  enableScrollSpy={true}
                  scrollSpyDelay={0}
                  suffix="+"
                />{" "}
                Reviews
              </p>
            </div>
            <div>
              <p className={`text-black`}>
                {" "}
                <CountUp
                  delay={0}
                  end={300}
                  duration={5}
                  enableScrollSpy={true}
                  scrollSpyDelay={0}
                  suffix="+"
                />{" "}
                Products
              </p>
            </div>
          </div>

          <Link href="/all-products"
            className={`btn shadow-none rounded-lg border-none bg-amber-500 text-black`}
          >
            Explore Products
          </Link>
        </div>
        <div>
          <img
            className="w-full rounded-2xl"
            src="https://i.ibb.co/Pzt9Yw7G/event-managers-showing-something-laptop-couple.jpg"
            alt=""
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
