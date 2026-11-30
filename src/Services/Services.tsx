
const Services = () => {
  const services = [
    {
      id: 1,
      title: "Wedding Photography",
      description:
        "Capture every special moment of your wedding, from intimate ceremonies to grand celebrations, with timeless photography that tells your unique love story.",
      image:
        "/wedding-service.webp",
      highlight: "blue",
      position: "right",
    },
    {
      id: 2,
      title: "Event Photography",
      description:
        "Professional event photography capturing the atmosphere, key moments and candid details of your corporate events and private celebrations.",
      image:
        "/event-services.webp",
      highlight: "red",
      position: "left",
    },
    {
      id: 3,
      title: "Portrait Photography",
      description:
        "Natural portraits tailored to your personality and style, from individual sessions to professional headshots, with flattering lighting and authentic expressions.",
      image:
        "/gallery-5.webp",
      highlight: "orange",
      position: "right",
    },
    {
      id: 4,
      title: "Commercial Photography",
      description:
        "Distinctive commercial photography showcasing your products, brand identity and creative vision through striking visuals that make your business stand out.",
      image:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=900&auto=format&fit=crop&q=85",
      highlight: "blue",
      position: "left",
    },
  ];
  return (
    <section className="relative z-30 overflow-hidden px-6 py-20 sm:px-10 lg:px-35">

      {/* Header */}
      <div className="mx-auto mb-16 flex max-w-350 flex-col justify-between gap-8 md:flex-row lg:items-center">

        <h1 className="max-w-163.5 font-Kalam mt-5 text-4xl leading-[1.12] tracking-wide text-text sm:text-5xl lg:text-5xl">
          Some moments happen once,


          <br />
         Their stories last forever,
          
          <br />
          
           <span className="relative inline-block isolate before:content-[''] before:absolute before:-left-1 before:-right-1 before:bottom-2 before:h-[60%]">
            Your vision is our focus.
          </span>
        </h1>
      </div>

      {/* Services */}
      <div
        id="all-services"
        className="mx-auto max-w-312.5"
      >
        {services.map((service) => (
          <div
            key={service.id}
            className={`mb-10 grid items-center gap-12 lg:mb-10 lg:grid-cols-2 lg:gap-20 ${
              service.position === "left"
                ? "lg:[&>*:first-child]:order-2"
                : ""
            }`}
          >

            {/* Image */}
            <div className="relative mx-auto w-full max-w-108">
              {/* Back frames */}
              <div className="absolute inset-0 translate-x-5.5 translate-y-4.5 rotate-[5deg] rounded-2xl border border-gray-400/80" />
              {/* Main image */}
              <div className="relative aspect-4/3 rotate-4 overflow-hidden rounded-2xl bg-gray-100 shadow-md">
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-full w-full object-cover"
                />
              </div>

            </div>

            {/* Text */}
            <div
              className={`max-w-110 ${
                service.position === "left"
                  ? "lg:ml-auto"
                  : ""
              }`}
            >
              <h2 className="mb-5 inline-block text-2xl font-extrabold leading-tight tracking-tight text-text font-Kalam sm:text-3xl">
                <span
                  className={`relative text-text z-10 ${
                    service.highlight === "blue"
                      ? "before:bg-[#236bf0]"
                      : service.highlight === "red"
                      ? "before:bg-[#fd2727cf]"
                      : "before:bg-[#2b8b31]"
                  } before:absolute before:-inset-x-1.5 before:bottom-0.5 before:-z-10 before:h-[65%] before:rounded-sm`}
                >
                  {service.title}
                </span>
              </h2>

              <p className="max-w-105 text-[14px] leading-[1.8] text-primary font-Kalam sm:text-[15px]">
                {service.description}
              </p>

            </div>
          </div>
        ))}
      </div>

    </section>
  );
};

export default Services;
