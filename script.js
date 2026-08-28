"use strict";

const getElement = selector => document.querySelector(selector);

const showLogin = () => {
  getElement("#login").classList.remove("hide");
  getElement("#user").focus();
};

const hideLogin = () => {
  getElement("#login").classList.add("hide");
  getElement("#user").value = "";
  getElement("#message").textContent = "";
};

const showLogout = () => {
  getElement("#logout").classList.remove("hide");
  getElement("#btn_logout").focus();
};

const hideLogout = () => {
  getElement("#logout").classList.add("hide");
  getElement("#name").textContent = "";
};

document.addEventListener("DOMContentLoaded", () => {
  const savedUser = localStorage.getItem("user");

  if (savedUser) {
    hideLogin();
    showLogout();
    getElement("#name").textContent = savedUser;
  } else {
    showLogin();
    hideLogout();
  }

  getElement("#btn_logout").addEventListener("click", () => {
    localStorage.removeItem("user");
    showLogin();
    hideLogout();
  });

  getElement("#btn_login").addEventListener("click", () => {
    const user = getElement("#user").value.trim();

    if (!user) {
      getElement("#message").textContent = "Please enter a user name.";
      getElement("#user").focus();
      return;
    }

    localStorage.setItem("user", user);
    hideLogin();
    showLogout();
    getElement("#name").textContent = user;
  });
});
