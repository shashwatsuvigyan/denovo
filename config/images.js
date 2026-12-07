/**
 * Photography.
 *
 * All images below are STAND-INS from Unsplash (free licence), chosen to set
 * the art direction until the clinic supplies its own photographs. None of
 * them shows the clinic, its staff or its patients, and the site never says
 * they do. Replace each `src` with a file in /public/images when real
 * photographs arrive (e.g. "/images/reception.jpg").
 */

const unsplash = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&q=75`;

export const images = {
  heroSmile: {
    src: unsplash("photo-1489278353717-f64c6ee8a4d2"),
    alt: "A woman laughing, her smile and skin in soft natural light",
  },
  dentalStill: {
    src: unsplash("photo-1606811856475-5e6fcdc6e509"),
    alt: "A dental mirror and explorer resting on a white surface",
  },
  dentalConsult: {
    src: unsplash("photo-1777331903190-341a3dd0441b"),
    alt: "A dentist and a patient talking in a bright dental surgery",
  },
  dentalChair: {
    src: unsplash("photo-1728342057953-94bfad8f0e7e"),
    alt: "A white dental chair beside a window",
  },
  skinConsult: {
    src: unsplash("photo-1552693673-1bf958298935"),
    alt: "A clinician in gloves examining a woman's facial skin",
  },
  skinLaser: {
    src: unsplash("photo-1570172619644-dfd03ed5d881"),
    alt: "A woman lying back during an in-clinic facial skin treatment",
  },
  skinCare: {
    src: unsplash("photo-1761718209835-c8586b7dcac0"),
    alt: "A brush applying a treatment to the skin, close up",
  },
  skinFacial: {
    src: unsplash("photo-1616394584738-fc6e612e71b9"),
    alt: "A treatment mask being applied during a facial",
  },
};

export const photoCredit = "Stand-in photography from Unsplash";
