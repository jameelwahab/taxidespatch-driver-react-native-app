import { Dimensions, Image, Pressable, StyleSheet, TouchableOpacity, View } from "react-native"
import { Description, Regular } from "./Typography"
import { Flex, Row } from "../UIComponents/FlexViews"
import { colors, icons } from "../utils"
import { useState } from "react"
import ImageSelector from "./ImageSelector"
import isArray from "../functions/isArray"
import isObject from "../functions/isObject"
import ImageZoomer from "./ImageZoomer"

const imageSize = (Dimensions.get("window").width - 70) / 5;
const ImageUploader = ({
	style = undefined,
	label = "Upload Image",
	multiple = false,
	defaultImg = undefined
}) => {
	const [img, setImg] = useState(null)
	const [showCameraModel, setShowCameraModel] = useState(false)
	const [selectImg, setSelectImg] = useState({ img: [], index: 0 })

	const closeModal = () => setShowCameraModel(false)


	const removeImage = (index) => {
		if (img.length == 0) {
			setImg(null)
		} else {
			img.splice(index, 1);
		}
		setImg([...img])
	}
	return (
		<View style={[{ marginTop: 15 }, style]}>
			<Regular fontFamily="B">{label}</Regular>
			<Row flexWrap="wrap">
				{(multiple && isArray(img)) ?
					img.map((x, i) => (
						<View key={i}>
							<TouchableOpacity
								onPress={() => setSelectImg({ index: i, img: multiple ? img : [{ uri: img.uri }] })}
								style={__styles.selectedImageView}>
								<Image source={{ uri: x?.uri }} style={__styles.selectImage} />
							</TouchableOpacity>
							<Pressable
								hitSlop={{ top: 5, bottom: 5, left: 5, right: 5 }}
								onPress={() => removeImage(i)}
								style={__styles.removeImageView}>
								{icons.cross(colors.white,)}
							</Pressable>
						</View>
					)) : !!img &&
					<View>
						<TouchableOpacity
							onPress={() => setSelectImg({ index: 0, img: multiple ? img : [{ uri: img.uri }] })}
							style={__styles.selectedImageView}>
							<Image source={{ uri: img?.uri }} style={__styles.selectImage} />
						</TouchableOpacity>
						<Pressable
							hitSlop={{ top: 5, bottom: 5, left: 5, right: 5 }}
							onPress={() => setImg(null)}
							style={__styles.removeImageView}>
							{icons.cross(colors.white,)}
						</Pressable>
					</View>
				}
				{(multiple || (!multiple && !isObject(img))) &&
					<TouchableOpacity
						onPress={() => setShowCameraModel(true)}
						style={__styles.selectView}>
						{icons.images(undefined, 18)}
						<Flex mt={6}>
							<Description fontFamily="B">{"Select"}</Description>
						</Flex>
					</TouchableOpacity>}
			</Row>
			{/* <Row alignItems="center" justifyContent="space-between">
					<Row alignItems="center">
						{!!img ?
							<TouchableOpacity
								onPress={() => setSelectImg({ isVisible: true, img: multiple ? img : [{ uri: img.uri }] })}
							>
								<Image source={{ uri: multiple ? img[0].uri : img.uri }} style={{ height: 50, width: 50, borderRadius: 10 }} />
							</TouchableOpacity>
							:
							<View style={{ width: 50, height: 50, alignItems: "center", justifyContent: "center", backgroundColor: colors.primary + '22', borderRadius: 10 }}>
								{icons.images(colors.black + "77")}
							</View>
						}
						<Description fontFamily="s" style={{ marginLeft: 5, }}>{!!img ? (multiple ? (img.length != 1 ? img.length + " selected" : img[0].name) : img.name) : "No image selected"}</Description>
					</Row>
					<Pressable
						onPress={() => setShowCameraModel(true)}
					>
						{icons.upload()}
					</Pressable>
				</Row> */}

			<ImageSelector
				multiple={multiple}
				isVisible={showCameraModel}
				closeModal={closeModal}
				onImagePicked={(res) => {
					if (multiple) {
						setImg((old) => !!old ? [...old, ...res] : res)
					} else {
						setImg(res)
					}
				}}
			/>
			<ImageZoomer
				closeModal={() => setSelectImg({ img: [], index: 0 })}
				visible={selectImg.img.length > 0}
				list={selectImg.img}
				index={selectImg?.index}
			/>
			{/* <ImageView
				images={selectImg.img}
				imageIndex={selectImg.index}
				visible={selectImg.isVisible}
				onRequestClose={() => setSelectImg({ isVisible: false, index: 0, img: [{ uri: "" }] })}

			/> */}

		</View>
	)
}

export default ImageUploader


const __styles = StyleSheet.create({
	selectView: { marginTop: 10, backgroundColor: colors.primaryLight, height: imageSize, width: imageSize, borderRadius: 5, alignItems: "center", justifyContent: "center" },
	removeImageView: { height: 20, width: 20, borderRadius: 20 / 2, alignItems: "center", justifyContent: "center", backgroundColor: colors.tomato, position: "absolute", right: 2, top: 0 },
	selectedImageView: { backgroundColor: colors.primaryLight, height: imageSize, width: imageSize, overflow: "hidden", borderRadius: 5, alignItems: "center", justifyContent: "center", marginRight: 10, marginTop: 10 },
	selectImage: { height: "100%", width: "100%", }

})
