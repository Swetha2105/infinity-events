window.additionalServiceItems = [
  {
    name: "Stage Decoration",
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80",
    description: "Custom stage settings that bring your event theme to life."
  },
  {
    name: "Balloon Decoration",
    image: "https://images.unsplash.com/photo-1741969494307-55394e3e4071?auto=format&fit=crop&w=800&q=80",
    description: "Balloon displays styled for birthdays, celebrations, and special moments."
  },
  {
    name: "Floral Decoration",
    image: "https://images.unsplash.com/photo-1558535284-39fe3f893047?auto=format&fit=crop&w=800&q=80",
    description: "Fresh floral accents and arrangements tailored to your celebration."
  },
  {
    name: "Wedding Decoration",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
    description: "Elegant ceremony and reception décor, coordinated to your vision."
  },
  {
    name: "Catering and Food Arrangements",
    image: "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=800&q=80",
    description: "Food service options arranged to suit your guests and event."
  },
  {
    name: "Photography and Videography",
    image: "https://images.unsplash.com/photo-1502982720700-bfff97f2ecac?auto=format&fit=crop&w=800&q=80",
    description: "Capture key moments through event photography and video."
  },
  {
    name: "Venue Booking",
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80",
    description: "Find a venue suited to your event style and guest list."
  },
  {
    name: "DJ and Music",
    image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=800&q=80",
    description: "Music and DJ entertainment selected to suit the celebration."
  },
  {
    name: "Lighting and Sound",
    image: "https://images.unsplash.com/photo-1505236858219-8359eb29e329?auto=format&fit=crop&w=800&q=80",
    description: "Sound and lighting to support the event atmosphere."
  },
  {
    name: "Digital Invitations",
    image: "https://images.unsplash.com/photo-1721176487015-5408ae0e9bc2?auto=format&fit=crop&w=800&q=80",
    description: "Share event details with custom digital invitations."
  },
  {
    name: "Printed Invitations",
    image: "https://images.unsplash.com/photo-1632610992723-82d7c212f6d7?auto=format&fit=crop&w=800&q=80",
    description: "Printed invitations designed for your event."
  },
  {
    name: "Return Gifts",
    image: "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=800&q=80",
    description: "Thoughtful return gifts arranged for your guests."
  },
  {
    name: "Customized Gifts",
    image: "https://images.unsplash.com/photo-1512909006721-3d6018887383?auto=format&fit=crop&w=800&q=80",
    description: "Personalized gifts suited to your event and recipients."
  },
  {
    name: "Anchoring and Entertainment",
    image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=800&q=80",
    description: "Hosts and entertainment to keep the event flowing."
  },
  {
    name: "Welcome Setup",
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80",
    description: "A welcoming entrance and setup for guests."
  },
  {
    name: "Guest Management",
    image: "https://images.unsplash.com/photo-1551590192-8070a16d9f67?auto=format&fit=crop&w=800&q=80",
    description: "Guest coordination and event-day assistance."
  },
  {
    name: "Transportation Arrangements",
    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80",
    description: "Transportation options organized for attendees and guests."
  },
  {
    name: "Complete Event Coordination",
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80",
    description: "Planning and coordination from setup through event day."
  },
  {
    name: "Paper Blast",
    image: "https://images.unsplash.com/photo-1584890132374-d69d5d01483e?auto=format&fit=crop&w=800&q=80",
    description: "A festive confetti effect for a memorable moment."
  }
];

document.addEventListener("DOMContentLoaded", () => {
  const serviceGrid = document.querySelector("#additionalServices");
  if (serviceGrid) {
    window.additionalServiceItems.forEach(service => {
      const card = document.createElement("article");
      card.className = "feature-card additional-service-card";

      const image = document.createElement("img");
      image.src = service.image;
      image.alt = service.name;
      image.loading = "lazy";
      image.decoding = "async";

      const content = document.createElement("div");
      content.className = "additional-service-copy";

      const title = document.createElement("h3");
      title.textContent = service.name;
      const description = document.createElement("p");
      description.textContent = service.description;

      content.append(title, description);
      card.append(image, content);
      serviceGrid.append(card);
    });
  }

  const galleryGrid = document.querySelector("#galleryGrid");
  if (galleryGrid) {
    window.additionalServiceItems.forEach(service => {
      const item = document.createElement("div");
      item.className = "gallery-item";
      item.dataset.category = "additional";

      const image = document.createElement("img");
      image.src = service.image;
      image.alt = service.name;
      image.loading = "lazy";
      image.decoding = "async";

      const overlay = document.createElement("div");
      overlay.className = "gallery-overlay";
      overlay.textContent = service.name;

      item.append(image, overlay);
      galleryGrid.append(item);
    });
  }
});
