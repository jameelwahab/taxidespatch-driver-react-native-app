const clipName = (txt) => {
	if (txt == undefined) return
	return txt.split(" ")[0][0] + txt.split(" ")[1][0]
}

export default clipName
