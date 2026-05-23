export const siteConfig = {
  title: "Restaurant 4P",
  author: "Thiên Bảo",
  description: "Website nhà hàng được xây dựng bằng Next.js",
  logo: "/images/logo.png",
  copyright: "Bản quyền © 2026 Thiên Bảo - Thiết kế và phát triển bằng Next.js",
  menu: [
    { name: "Trang chủ", href: "/#hero-area" },
    { name: "Giới thiệu", href: "/#about-us" },
    { name: "Bài viết", href: "/#blog" },
    { name: "Bảng giá", href: "/#price" },
    { name: "Tin tức", href: "/#subscribe" },
    { name: "Liên hệ", href: "/#contact-us" }
  ],
  footer: {
    contactInfoTitle: "THÔNG TIN <span>LIÊN HỆ</span>",
    blogTitle: "BÀI VIẾT <span>MỚI NHẤT</span>",
    galleryTitle: "THƯ VIỆN <span>HÌNH ẢNH</span>",
    socialTitle: "THEO DÕI <span>CHÚNG TÔI</span>",
    contactItem: [
      {
        title: "Điện thoại",
        icon: "fa fa-phone",
        content: "0123 456 789",
        link: "tel:0123456789"
      },
      {
        title: "Địa chỉ",
        icon: "fa fa-map-marker",
        content: "Biên Hòa, Đồng Nai, Việt Nam",
        link: "https://maps.google.com"
      },
      {
        title: "Email",
        icon: "fa fa-envelope",
        content: "thienbao@example.com",
        link: "mailto:thienbao@example.com"
      }
    ],
    gallery: [
      "/images/slider/slider-img-1.jpg",
      "/images/slider/slider-img-2.jpg",
      "/images/slider/slider-img-3.jpg",
      "/images/slider/slider-img-4.jpg",
      "/images/slider/slider-img-1.jpg",
      "/images/slider/slider-img-2.jpg"
    ],
    socialLink: [
      { icon: "facebook", link: "https://facebook.com" },
      { icon: "twitter", link: "https://twitter.com" },
      { icon: "instagram", link: "https://instagram.com" },
      { icon: "youtube", link: "https://youtube.com" }
    ]
  }
};

export const homepage = {
  heroArea: {
    bgImage: "/images/header.jpg",
    overlay: true
  },
  gallery: {
    title: "FEATURED WORKS",
    images: [
      "/images/slider/slider-img-1.jpg",
      "/images/slider/slider-img-2.jpg",
      "/images/slider/slider-img-3.jpg",
      "/images/slider/slider-img-4.jpg",
      "/images/slider/slider-img-1.jpg",
      "/images/slider/slider-img-2.jpg",
      "/images/slider/slider-img-3.jpg",
      "/images/slider/slider-img-4.jpg"
    ]
  },
  about: {
    image: "/images/cooker-img.png",
    title: "Featured Your <span> Restaurant’s</span> Website Has To Look Good",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in <br />voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat Ut enim ad minim veniam"
  },
  blog: {
    title: "Our Latest <span>Blog</span>",
    bgImage: "/images/blog/blog-bg.jpg",
    overlay: true
  },
  pricing: {
    title: "Our Easy <span>PRICE</span>",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco",
    subtitle: "FEATURED ON THE WEEK",
    items: [
      {
        title: "Pancakes n' Such Titas",
        description:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim",
        price: "$ 125.00"
      },
      {
        title: "Caesar Salad",
        description:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim",
        price: "$ 100.00"
      },
      {
        title: "Steak with a Garlic and Parsley Risotto",
        description:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim",
        price: "$ 20.00"
      },
      {
        title: "Meat of Skewers",
        description:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim",
        price: "$ 45.00"
      },
      {
        title: "Pancakes n' Such",
        description:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim",
        price: "$ 25.00"
      }
    ]
  },
  subscription: {
    bgImage: "/images/subscribe-bg.jpg",
    title: "SUBSCRIBE to our <span>NEWSLETTER</span>",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod",
    formAction:
      "https://themefisher.us9.list-manage.com/subscribe/post?u=f95ece2732a6e9925f2e70a61&id=b1e227529e",
    formName: "b_f95ece2732a6e9925f2e70a61_b1e227529e",
    overlay: true
  },
  contact: {
    title: "Let's <span> Contact Us </span>",
    subtitle: "SIGN UP FOR EMAIL ALERTS",
    formAction: "#"
  }
};
