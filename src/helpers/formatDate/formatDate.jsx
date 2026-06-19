function formatDate(date){

    const dutchFormat = {
        day: 'numeric',
        month:'long',
        year: 'numeric'
    }

    const parsedDate = new Date(date)

    return parsedDate.toLocaleDateString('nl-NL', dutchFormat);
}

export default formatDate;