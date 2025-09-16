'use strict';
import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  Platform,
  TextInput,
  FlatList,
  TouchableHighlight,
  SafeAreaView,
  Pressable,
} from 'react-native';
import Modal from 'react-native-modal';
import contriesList from '../assets/data/countryList.json';
import {fonts, colors, icons} from '../utils';
import {Heading, Regular, Title} from './Typography';
import MyInputs from './MyInputs';

export default function CountryModal({
  selectCountry = () => {},
  isVisible,
  closeModal,
  showCountryCode = true,
}) {
  const [searchText, setSearchText] = useState('');
  const [listData, setListData] = useState([]);

  const searchInList = text => {
    setSearchText(text);
    if (text.trim() == '') {
      setListData(contriesList);
    } else {
      let filteredData = contriesList.filter(item => {
        return item.name.toLowerCase().includes(text.toLowerCase().trim());
      });

      setListData(filteredData);
    }
  };

  useEffect(() => {
    if (isVisible) {
      setTimeout(() => {
        setListData(contriesList);
      }, 300);
    } else {
      setTimeout(() => {
        setListData([]);
      }, 300);
    }

    return () => {
      setListData([]);
    };
  }, [isVisible]);

  const onSelectCountry = country => {
    closeModal();
    selectCountry(country);
    setSearchText('');
    setListData(contriesList);
  };

  return (
    <Modal
      isVisible={isVisible}
      onBackButtonPress={closeModal}
      onBackdropPress={closeModal}
      useNativeDriverForBackdrop={true}
      onModalHide={() => setSearchText('')}
      style={{margin: 0}}
      animationInTiming={300}
      animationOutTiming={300}
      animationIn={'slideInRight'}
      animationOut={'slideOutRight'}>
      <SafeAreaView
        style={{
          borderTopLeftRadius: 10,
          borderTopRightRadius: 10,
          flex: 1,
          backgroundColor: colors.white,
        }}>
        <View style={ModalStyle.container}>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              padding: 10,
            }}>
            <View>
              <Heading color={colors.text}>Countries</Heading>
              {/* <MyText color={colors.black2} fontSize={12}>Select your country from list below</MyText> */}
            </View>
            <Pressable
              hitSlop={{top: 10, bottom: 10, left: 10, right: 10}}
              onPress={closeModal}>
              {/* {icons.crosssWithCircle()} */}
              {icons.cross()}
            </Pressable>
          </View>
          <View>
            {/* <Pressable onPress={closeModal} style={{ alignSelf: "flex-end", marginRight: 10, marginBottom: 10 }}>
              <Image source={require('../assets/cross.png')} />
              {icons.crosssWithCircle()}
            </Pressable> */}
          </View>
          <View style={ModalStyle.searchView}>
            <View>{/* {icons.search()} */}</View>
            <View style={{flex: 1}}>
              <MyInputs
                style={{marginHorizontal: -5}}
                value={searchText}
                handleChange={searchInList}
                placeholder="Serach your country..."
                placeholderTextColor={colors.placeholder}
              />
            </View>
          </View>
          <View style={{flex: 1}}>
            <FlatList
              showsVerticalScrollIndicator={false}
              data={listData}
              maxToRenderPerBatch={50}
              keyboardShouldPersistTaps="handled"
              keyExtractor={(item, index) => {
                return index.toString();
              }}
              ItemSeparatorComponent={() => (
                <View
                  style={{
                    height: 0.7,
                    width: '100%',
                    alignSelf: 'center',
                    backgroundColor: colors.boxBorder,
                  }}
                />
              )}
              contentContainerStyle={{paddingBottom: 30}}
              renderItem={({item, index}) => (
                <TouchableHighlight
                  underlayColor={colors.white + '11'}
                  onPress={() => onSelectCountry(item)}>
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      paddingVertical: 15,
                      paddingHorizontal: 10,
                    }}>
                    <View>
                      {/* <SvgUri width={30} height={30} uri={item.image} /> */}
                      <Regular>{item.flag}</Regular>
                    </View>
                    <View style={{marginLeft: 10, flex: 1}}>
                      <Title>{item.name} </Title>
                    </View>
                    <View>
                      <Title>
                        {showCountryCode ? item?.dial_code : item.code}
                      </Title>
                    </View>
                  </View>
                </TouchableHighlight>
              )}
            />
          </View>
        </View>
      </SafeAreaView>
    </Modal>
  );
}

const ModalStyle = StyleSheet.create({
  title: {
    fontSize: 24,
    color: colors.text,
    fontWeight: '500',
    textAlign: 'center',
  },
  modal: {
    margin: 0,
    marginTop: 'auto',
    flex: Platform.OS == 'android' ? 0.99 : 0.95,
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  container: {
    flex: 1,
  },
  searchView: {
    flexDirection: 'row',
    backgroundColor: colors.black3 + '33',
    alignItems: 'center',
    paddingHorizontal: 10,
    borderRadius: 10,
    marginHorizontal: 10,
    // marginTop: 10,
    marginBottom: 10,
  },
  flatlistItemText: {
    fontSize: 16,
    paddingVertical: 15,
    fontWeight: 'bold',
  },
});
