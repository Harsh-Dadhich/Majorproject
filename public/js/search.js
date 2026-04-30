// const input = document.getElementById("searchInput");
// const resultsDiv = document.getElementById("results");

// let timeout;

// if (input) {
//   input.addEventListener("input", () => {
//     clearTimeout(timeout);

//     timeout = setTimeout(async () => {
//       const query = input.value.trim();

//       if (!query) {
//         resultsDiv.innerHTML = "";
//         return;
//       }

//       try {
//         // const res = await fetch(`/search?query=${query}`);
//         const res = await fetch(`/listings/search?query=${query}`);
//         const data = await res.json();

//         resultsDiv.innerHTML = "";

//         if (data.length === 0) {
//           resultsDiv.innerHTML = "<p>No results found</p>";
//           return;
//         }

//         data.forEach(item => {
//           resultsDiv.innerHTML += `
//             <div class="search-item">
//               <a href="/listings/${item._id}">
//                 ${item.title}
//               </a>
//             </div>
//           `;
//         });

//       } catch (err) {
//         console.log(err);
//       }

//     }, 300);
//   });
// }

console.log("Search JS Loaded");

const input = document.getElementById("searchInput");
const resultsDiv = document.getElementById("results");

if (input) {
    input.addEventListener("input", async () => {
        const query = input.value.trim();

        console.log("Typing:", query);

        if (!query) {
            resultsDiv.innerHTML = "";
            return;
        }

        try {
            const res = await fetch(`/listings/search?query=${query}`);
            console.log("API called");

            const data = await res.json();
            console.log("Response:", data);

            resultsDiv.innerHTML = "";

            data.forEach(item => {
                resultsDiv.innerHTML += `<div>${item.title}</div>`;
            });

        } catch (err) {
            console.log("ERROR:", err);
        }
    });
}