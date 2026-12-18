const form = document.getElementById("form");
const input = document.getElementById("name");
const userBox = document.querySelector(".user-container");

async function getUser(username) {
  const api = `https://api.github.com/users/${username}`;
  const response = await fetch(api);

  if (!response.ok) {
    throw new Error("User not found!");
  }

  return await response.json();
}

function showLoading() {
  userBox.innerHTML = `
    <div class="loader"></div>
    <p>Loading profile...</p>
  `;
}

function showError(message) {
  userBox.innerHTML = `<p>${message}</p>`;
}

function renderUser(user) {
  userBox.innerHTML = `
    <img src="${user.avatar_url}" alt="${user.login}" />
    <h2>${user.name || user.login}</h2>
    <p>${user.bio || "No bio available"}</p>
    <p>Username: ${user.login}</p>
    <p>Followers: ${user.followers}</p>
    <p>Following: ${user.following}</p>
    <p>Public Repos: ${user.public_repos}</p>
    <a href="${user.html_url}" target="_blank" rel="noopener noreferrer">
      View GitHub Profile
    </a>
  `;
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const username = input.value.trim();

  if (!username) {
    showError("Please enter username!");
    return;
  }

  showLoading();

  try {
    const user = await getUser(username);
    renderUser(user);
  } catch (error) {
    showError(error.message);
  }

  form.reset();
});
