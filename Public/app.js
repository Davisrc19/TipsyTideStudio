const previewButton = document.getElementById("previewBtn");

previewButton.addEventListener("click", async () => {

    const concept = document.getElementById("concept").value;

    const response = await fetch("/preview-prompt", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            concept
        })

    });

    const data = await response.json();

    document.getElementById("promptOutput").textContent =
        data.prompt ?? data.error;

});