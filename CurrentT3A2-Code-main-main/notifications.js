// Search Tasks
searchBox.addEventListener("keyup", () => {

    const searchText =
        searchBox.value.toLowerCase();

    document
        .querySelectorAll(".task")
        .forEach(task => {

            const text =
                task.textContent.toLowerCase();

            if (text.includes(searchText)) {

                task.style.display = "flex";

            } else {

                task.style.display = "none";

            }

        });

});
