const hamburgerBtn = document.querySelector(".hamburger-btn");
const mobileMenu = document.querySelector(".mobile-menu");
const openIcon = document.querySelector(".open-menu");
const closeIcon = document.querySelector(".close-menu");
const digitalDiv = document.querySelector(".section--digital__content");
const articleDiv = document.querySelector(".section--article__content");
const header = document.querySelector(".header");

hamburgerBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("active");
    if (openIcon.style.display !== "none") {
        openIcon.style.display = "none";
        closeIcon.style.display = "inline-block";
    } else {
        openIcon.style.display = "inline-block";
        closeIcon.style.display = "none";
    }
    if (header.classList.contains("active")) {
        header.classList.remove("active");
    } else {
        header.classList.add("active");
    }
});

const digitalData = [
    {
        img: "./images/icon-online.svg",
        heading: "Online Banking",
        text: " Our modern web and mobile applications allow you to keep track of your finances wherever you are in the world.",
    },
    {
        img: "./images/icon-budgeting.svg",
        heading: "Simple Budgeting",
        text: "See exactly where your money goes each month. Receive notifications when you’re close to hitting your limits.",
    },
    {
        img: "./images/icon-onboarding.svg",
        heading: "Fast Onboarding",
        text: "We don’t do branches. Open your account in minutes online and start taking control of your finances right away.",
    },
    {
        img: "./images/icon-api.svg",
        heading: "Open API",
        text: "Manage your savings, investments, pension, and much more from one account. Tracking your money has never been easier.",
    },
];
let html = "";
digitalData.forEach((item) => {
    html += `
    <div class="digital--cart">
        <img src="${item.img}" />
        <h2>${item.heading} </h2>
        <p>
            ${item.text} 
        </p>
    </div>
`;
});
digitalDiv.innerHTML = html;

const articleData = [
    {
        img: "./images/image-currency.jpg",
        author: "By Claire Robinson",
        heading: "Receive money in any currency with no fees",
        text: "The world is getting smaller and we’re becoming more mobile. So why should you be forced to only receive money in a single …",
    },
    {
        img: "./images/image-restaurant.jpg",
        author: "By Wilson Hutton",
        heading: "Treat yourself without worrying about money",
        text: "Our simple budgeting feature allows you to separate out your spending and set realistic limits each month. That means you …",
    },
    {
        img: "./images/image-plane.jpg",
        author: "By Wilson Hutton",
        heading: "Take your Digitalbank card wherever you go",
        text: "We want you to enjoy your travels. This is why we don’t charge any fees on purchases while you’re abroad. We’ll even show you …",
    },
    {
        img: "./images/image-confetti.jpg",
        author: "By Claire Robinson",
        heading: "Our invite-only Beta accounts are now live!",
        text: "After a lot of hard work by the whole team, we’re excited to launch our closed beta. It’s easy to request an invite through the site ...",
    },
];
let html_2 = "";
articleData.forEach((item) => {
    html_2 += `
        <div class="article--cart">
                        <div class="article--cart__bg">
                            <img
                                src="${item.img}"
                                alt="currency"
                            />
                        </div>
                        <div class="article--cart__content">
                            <p class="article--author">${item.author}} </p>
                            <h3 class="article--heading">
                                ${item.heading} 
                            </h3>
                            <p class="article--text">
                                ${item.text} 
                            </p>
                        </div>
                    </div>
    `;
});
articleDiv.innerHTML = html_2;
