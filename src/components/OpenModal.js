import React, {forwardRef, useImperativeHandle, useState} from 'react';
import {
  View,
  StyleSheet,
  Platform,
  FlatList,
  SafeAreaView,
  TouchableHighlight,
} from 'react-native';
import Modal from 'react-native-modal';
import {colors} from '../utils';
import {Regular} from './Typography';

export default OptionModal = forwardRef(
  ({noIcon = false, renderItem, onSelect, titleKey}, ref) => {
    const [isVisible, setIsVisible] = useState(false);
    const [list, setList] = useState([]);

    const closeModal = () => {
      setIsVisible(false);
    };

    const openModal = items => {
      setList(items);
      setIsVisible(true);
    };

    useImperativeHandle(
      ref,
      () => {
        return {
          openModal,
          closeModal,
        };
      },
      [],
    );

    const __renderItem = ({item, index}) => {
      return (
        <TouchableHighlight
          onPress={() => onSelect(item)}
          underlayColor={colors.primaryLight}>
          <View
            style={{
              paddingVertical: 12,
              flexDirection: 'row',
              alignItems: 'center',
              paddingLeft: 20,
            }}>
            {!!item.icon && noIcon == false && (
              <View
                style={{
                  height: 25,
                  width: 25,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}>
                {item.icon()}
              </View>
            )}
            <View style={{marginLeft: 10}}>
              {
                <Regular fontSize={16}>
                  {!!titleKey ? item[titleKey] : item.title}
                </Regular>
              }
            </View>
          </View>
        </TouchableHighlight>
      );
    };
    return (
      <Modal
        isVisible={isVisible}
        onBackButtonPress={closeModal}
        onBackdropPress={closeModal}
        useNativeDriverForBackdrop={true}
        style={{margin: 0}}
        animationInTiming={300}
        animationOutTiming={300}>
        <SafeAreaView
          style={{
            borderTopLeftRadius: 10,
            borderTopRightRadius: 10,
            marginTop: 'auto',
            backgroundColor: colors.white,
          }}>
          <View style={ModalStyle.container}>
            <View style={{maxHeight: 700}}>
              <FlatList
                showsVerticalScrollIndicator={false}
                data={list}
                maxToRenderPerBatch={50}
                keyboardShouldPersistTaps="handled"
                keyExtractor={(item, index) => {
                  return 'Options' + index.toString();
                }}
                // contentContainerStyle={{ paddingBottom: 30 }}
                renderItem={renderItem || __renderItem}
              />
            </View>
          </View>
        </SafeAreaView>
      </Modal>
    );
  },
);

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
    // flex: 1,
    maxHeight: 700,
    paddingBottom: 10,
    paddingVertical: 10,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  searchView: {
    flexDirection: 'row',
    backgroundColor: colors.backgorund5,
    alignItems: 'center',
    // paddingHorizontal: 10,
    borderRadius: 10,
    marginHorizontal: 10,
    marginTop: 10,
    marginBottom: 10,
    flex: 1,
  },
  flatlistItemText: {
    fontSize: 16,
    paddingVertical: 15,
    fontWeight: 'bold',
  },
});
