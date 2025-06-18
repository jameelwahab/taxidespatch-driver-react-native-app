import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native'
import { colors, icons } from '../utils'
import { statusColors } from '../utils/constant'
import { Row, Flex } from '../UIComponents/FlexViews'
import CircaleIconView from '../components/CircleIconView'
import { Regular, Title, Description } from '../components/Typography'
import clipName from '../functions/clipName'
import { routes } from '../navigations/routes'

const JobView = ({ item, index, type }) => {
  const navigation = useNavigation()

  const divider = () => (
    <View style={{ height: "100%", width: 1, backgroundColor: colors.border, opacity: 0.2 }} />
  )



  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => navigation.navigate(routes.jobsDetail, { item, type })}
      style={{ backgroundColor: colors.white, paddingHorizontal: 10, paddingBottom: 10, borderRadius: 10, marginBottom: 10 }}>

      <Row justifyContent="center">
        <View style={{ backgroundColor: statusColors[item?.status].bg, width: 100, height: 20, alignItems: "center", borderBottomEndRadius: 5, borderBottomLeftRadius: 5 }}>
          <Regular color={statusColors[item?.status].text} style={{ textTransform: "capitalize" }}>{item?.status}</Regular>
        </View>
      </Row>

      <Row alignItems="center">
        <View style={{ backgroundColor: colors.secondary, width: 30, height: 30, borderRadius: 50, alignItems: 'center', justifyContent: 'center' }}>
          <Description color={colors.white}>{clipName(item.referene)}</Description>
        </View>
        <View style={{ marginLeft: 5 }}>
          <Title style={{}}>{item.referene}</Title>
        </View>
      </Row>

      <View style={{ marginTop: 15, paddingHorizontal: 10 }}>
        <View style={{}}>

          <Row style={{}} alignItems="center" justifyContent="space-between">

            <Flex flex={1} >
              <Regular fontFamily="b">Price</Regular>
              <Row marginTop={5} alignItems="center">
                <CircaleIconView
                  icon={() => icons.pound(colors.primary, 10)}
                  color={colors.secondary}
                  size={18}
                />
                <Flex ml={3}>
                  <Description fontFamily="s">{"20"}</Description>
                </Flex>
              </Row>
            </Flex>

            {/* <View style={{ alignItems: 'center', justifyContent: 'center', marginRight: 10 }}>
            <Regular fontFamily="b" style={{ marginLeft: 5 }}>Price</Regular>
            <Row alignItems="center">
              <CircaleIconView
                icon={() => icons.cash(undefined, 10)}
                color={colors.secondary}
              />

              <Heading style={{ marginTop: 3 }}>£20</Heading>
            </Row>
          </View> */}

            {divider()}



            <Flex flex={1} ml={10} >
              {/* <View style={{ backgroundColor: colors.lightBG, borderRadius: 10, padding: 5, }}> */}
              <Regular fontFamily="b" >Price</Regular>
              <Row marginTop={5} alignItems="center">
                <CircaleIconView
                  icon={() => icons.money(colors.primary, 8)}
                  color={colors.secondary}
                  size={18}
                />
                <Flex ml={3}>
                  <Description fontFamily="s">{"Cash"}</Description>
                </Flex>
              </Row>
              {/* </View> */}
            </Flex>

            {/* <View style={{ alignItems: 'center', }}>
            <Row>

              <CircaleIconView
                icon={() => icons.money(colors.pickerPointer, 10)}
                color={colors.pickerPointer}
                size={20}
              />

              <Regular fontFamily="b" style={{ marginLeft: 5 }}>Pay Type</Regular>
            </Row>
            <Row style={{ paddingTop: 5 }} >

              <Row alignItems="center">
                <Description fontFamily="s" style={{ marginRight: 5 }}>Cash</Description>

              </Row>

            </Row>
          </View> */}

            {divider()}

            <Flex flex={1.3} ml={10} >
              <Regular fontFamily="b" >Contact</Regular>
              <Row marginTop={5} alignItems="center">
                <CircaleIconView
                  icon={() => icons.phoneFilled(colors.primary, 10)}
                  color={colors.secondary}
                  size={18}
                />
                <Flex ml={3}>
                  <Description fontFamily="s">{item.phone}</Description>
                </Flex>
              </Row>
            </Flex>
          </Row>
        </View>

        {/* <Divider height={1} mt={10} mb={10} /> */}

        <View style={{ marginTop: 15 }}>

          <Row alignItems="center" justifyContent="space-between">


            {/* <View style={{ alignItems: 'center', }}>
            <Regular fontFamily="b" style={{ marginLeft: 5 }}>Passengers</Regular>

            <Row style={{ paddingTop: 15 }} >

              <Row style={{ paddingRight: 15 }} alignItems="center">
                <Description style={{ marginRight: 5 }}>2</Description>

                <CircaleIconView
                  icon={() => icons.person(colors.pickerPointer, 8)}
                  color={colors.pickerPointer}
                  size={15}
                />
              </Row>

              <Row alignItems="center">
                <Description style={{ marginRight: 5 }}>2</Description>
                <CircaleIconView
                  icon={() => icons.child(colors.pickerPointer, 10)}
                  color={colors.pickerPointer}
                  size={18}
                />
              </Row>

            </Row>
          </View> */}
            <Flex flex={1} >
              <Regular fontFamily="b">Passengers</Regular>
              <Row marginTop={5} >
                <Row style={{ paddingRight: 15 }} alignItems="center">
                  <CircaleIconView
                    icon={() => icons.person(colors.pickerPointer, 8)}
                    color={colors.pickerPointer}
                    size={15}
                  />
                  <Description style={{ marginLeft: 5 }}>2</Description>
                </Row>

                <Row alignItems="center">
                  <CircaleIconView
                    icon={() => icons.child(colors.pickerPointer, 10)}
                    color={colors.pickerPointer}
                    size={18}
                  />
                  <Description style={{ marginLeft: 5 }}>2</Description>
                </Row>
              </Row>
            </Flex>
            {divider()}
            {/* <View style={{ height: "100%", width: 1, backgroundColor: colors.border, opacity: 0.2 }} /> */}

            <Flex flex={1} ml={10} >
              <Row>
                <Regular fontFamily="b" >Luggages</Regular>
              </Row>
              <Row marginTop={5} >
                <Row style={{ paddingRight: 15 }}>
                  <CircaleIconView
                    icon={() => icons.handBag(colors.dropPointer, 8)}
                    color={colors.dropPointer}
                    size={15}
                  />
                  <Description style={{ marginLeft: 5 }}>3</Description>
                </Row>

                <Row>
                  <CircaleIconView
                    icon={() => icons.luggage(colors.dropPointer, 8)}
                    color={colors.dropPointer}
                    size={15}
                  />
                  <Description style={{ marginLeft: 5 }}>4</Description>
                </Row>

              </Row>
            </Flex>

            {divider()}


            <Flex flex={1.3} ml={10} >

              <Regular fontFamily="b" >Schedule</Regular>
              <Row marginTop={5} alignItems="center">
                {icons.clock(colors.secondary, 12)}
                {/* <CircaleIconView
                icon={() => icons.clock(colors.secondary, 12)}
                color={colors.secondary}
                size={15}
              /> */}

                <Description style={{ marginLeft: 5 }} fontFamily="s" >May 29, 09:23 PM</Description>
              </Row>
            </Flex>

          </Row>

        </View>
      </View>
      <View style={{ marginTop: 15 }}>
        {item.locationsArr.map((x, i) => (
          <Row alignItems="center" marginTop={5} key={i}>
            {icons.location(x?.type == "pickup" ? "#428D4D" : "#D73131", 15)}
            <Flex ml={5}>
              <Description fontFamily="s" numberOfLines={1}>{x?.address}</Description>
            </Flex>
          </Row>
        ))}
      </View>


    </TouchableOpacity>
  )
}
export default JobView