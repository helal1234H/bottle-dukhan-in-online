


const getLocalStorage = () => {
    const localStoraeString = localStorage.getItem('bottleDetails')
    if (localStoraeString) {
        const storagecard = JSON.parse(localStoraeString);
        return storagecard;
    } else {
        return []
    }

}

const seveStorageCard = (cart) => {
    const cardStengified = JSON.stringify(cart)
    localStorage.setItem('bottleDetails', cardStengified) // ✅ key + value
}


const AddLocalstorage = id => {
    const cart = getLocalStorage()
    const newCardStore = [...cart, id]
    seveStorageCard(newCardStore)
}
export { getLocalStorage, AddLocalstorage }