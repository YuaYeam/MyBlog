(() => {
  // <stdin>
  var featured_posts = document.querySelector(".featured-posts");
  featured_posts.addEventListener("wheel", (event) => {
    event.preventDefault();
    featured_posts.scrollLeft += event.deltaY;
  });
  alert("test");
})();
