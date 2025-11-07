export async function getData(url) {
    const res = await fetch(url, { cache: "no-store" });
    console.log(res.status, url); // وضعیت HTTP رو چاپ کن


    if (!res.ok) {
        throw new Error("Failed to fetch data");
    }

    return res.json();
}



export async function getById(url, id) {
    const res = await fetch(`${url}/${id}`, { next: "no store" });
    console.log(res.status, url); // وضعیت HTTP رو چاپ کن

    console.log(res.status, url);

    if (!res.ok) {
        throw new Error("Failed to fetch data");
    }

    return res.json();
}