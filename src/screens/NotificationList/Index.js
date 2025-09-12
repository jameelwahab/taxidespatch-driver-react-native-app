import {
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useCallback, useEffect, useState} from 'react';
import RootView from '../../components/RootView';
import MyHeader from '../../components/MyHeader';
import {
  ACCEPT_JOB_REQUEST,
  NOTIFICATION_LIST,
} from '../../DAL/notificationList';
import {
  Description,
  Heading,
  Regular,
  Title,
} from '../../components/Typography';
import {Row} from '../../UIComponents/FlexViews';
import {colors} from '../../utils';
import MyLoader from '../../components/MyLoading';
import {routes} from '../../navigations/routes';
import MyRefreshControl from '../../components/MyRefreshingControl';
import {useFocusEffect} from '@react-navigation/native';
import EmptyView from '../../components/MyEmptyView';
import dayjs from 'dayjs';
import {useDispatch, useSelector} from 'react-redux';
import {selectUser, setUser} from '../../redux/reducers/userSlices';

const NotificationList = ({navigation}) => {
  const {user} = useSelector(selectUser);
  const dispatch = useDispatch();
  const [notificationList, setNotificationList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  //   render notification list
  const __notificationlist = ({item}) => {
    return (
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() =>
          navigation.navigate(routes.jobsDetail, {
            jobId: item.module_id,
            type: 'notification',
          })
        }
        style={[styles.notificationbanner_container]}>
        <Title style={styles.title}>{item.title}</Title>
        <Regular>{item.description}</Regular>
        <Regular style={{marginTop: 10, fontWeight: '600'}}>
          {dayjs(item.createdAt).format('YYYY-MM-DD  hh:mm A')}
        </Regular>
        <Row alignItems="center" marginTop={20}>
          <TouchableOpacity
            style={styles.notificationbanner_btn_decline}
            onPress={() => {
              requestAcceptDeclineAlert(
                'decline',
                `Are you sure you want to decline the request?`,
                item.module_id,
              );
            }}>
            <Title color="#FFF">Decline</Title>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.notificationbanner_btn_accept}
            onPress={() =>
              requestAcceptDeclineAlert(
                'accepted',
                `Are you sure you want to accept the request?`,
                item.module_id,
              )
            }>
            <Title color="#FFF">Accept</Title>
          </TouchableOpacity>
        </Row>
      </TouchableOpacity>
    );
  };

  // aler for request accept and decline
  const requestAcceptDeclineAlert = (action, message, jobId) => {
    Alert.alert('Alert', message, [
      {text: 'No'},
      {text: 'Yes', onPress: () => postRequestStatus(jobId, action)},
    ]);
  };
  // refresh
  const onRefresh = () => {
    setRefreshing(true);
    getNotificationList();
    return null;
  };
  //   post request status
  const postRequestStatus = async (jobId, action) => {
    const updatedNotificationList = notificationList.filter(
      el => el.module_id != jobId,
    );
    console.log(updatedNotificationList);

    setNotificationList(updatedNotificationList);
    console.log(updatedNotificationList);
    console.log(jobId, action);
    // return;
    try {
      const res = await ACCEPT_JOB_REQUEST({navigation, jobId, action});
      if (res.code == 200 && action == 'accepted') {
        navigation.navigate(routes.jobsDetail, {jobId});
      }
      if (updatedNotificationList.length === 0) {
        console.log('Dispatch------');
        dispatch(
          setUser({
            user: {
              ...user,
              unread_notifications_count: 0,
            },
            token: user?.token,
          }),
        );
      }
      console.log('Full response', res);
    } catch (error) {
      console.log('Post request status error', error);
    }
  };

  // get notification list
  const getNotificationList = async () => {
    try {
      const res = await NOTIFICATION_LIST({navigation});
      if (res?.code == 200) {
        console.log('Notification', res.notifications);
        setNotificationList(res.notifications);
      }
      setRefreshing(false);
    } catch (error) {
      setLoading(false);
      setRefreshing(false);
      console.log('Fetch notification list error', error);
    } finally {
      setRefreshing(false);
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      setLoading(true);
      getNotificationList();
    }, []),
  );
  return (
    <RootView isInBottomTab>
      {/*=====header=====*/}
      <MyHeader title="Notifications" />
      {/*=====notification list=====*/}
      <FlatList
        refreshControl={
          <MyRefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        data={notificationList}
        keyExtractor={item => item._id}
        contentContainerStyle={{paddingVertical: 20}}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={!loading && <EmptyView />}
        renderItem={__notificationlist}
      />
      {/*======loader=====*/}
      <MyLoader enable={loading} />
    </RootView>
  );
};

export default NotificationList;

const styles = StyleSheet.create({
  notificationbanner_container: {
    borderWidth: 0.3,
    marginBottom: 15,
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    borderColor: colors.separator,
  },
  title: {
    marginBottom: 5,
  },
  notificationbanner_btn_decline: {
    flex: 1,
    height: 35,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    borderWidth: 0.3,
    borderColor: 'silver',
    backgroundColor: colors.tomato,
    marginHorizontal: 20,
  },
  notificationbanner_btn_accept: {
    flex: 1,
    backgroundColor: '#04A96D',
    height: 35,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    marginHorizontal: 20,
  },
});
