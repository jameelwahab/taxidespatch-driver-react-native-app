import {FlatList, Pressable} from 'react-native';
import React, {useCallback, useEffect, useRef, useState} from 'react';
import RootView from '../../../components/RootView';
import MyHeader from '../../../components/MyHeader';
import MyRefreshingControl from '../../../components/MyRefreshingControl';
import {Flex} from '../../../UIComponents/FlexViews';
import {colors} from '../../../utils';
import {Description, Regular} from '../../../components/Typography';
import JobView from '../../../MajorComponents/JobView';
import {JOBS_LIST} from '../../../DAL';
import MyLoader from '../../../components/MyLoading';
import EmptyView from '../../../components/MyEmptyView';
import {storage} from '../../../functions/mmkv';
import FooterLoader from '../../../components/FooterLoader';
import {useFocusEffect} from '@react-navigation/native';
import {routes} from '../../../navigations/routes';
import {useDispatch, useSelector} from 'react-redux';
import {selectUser} from '../../../redux/reducers/userSlices';

const JobList = ({navigation}) => {
  const {user} = useSelector(selectUser);
  const [selectedTab, setSelectedTab] = useState(0);
  const [list, setlist] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const pagination = useRef({page: 0, canLoadMore: false});
  const [loading, setLoading] = useState({
    overall: false,
    refreshing: false,
    pagination: false,
  });
  const [tabs, setTabs] = useState([
    {
      title: 'All',
      key: 'all',
    },
    {
      title: 'Upcoming Job',
      key: 'assigned',
    },
    {
      title: 'New Job Requests',
      key: 'waiting',
    },
    {
      title: 'Live',
      key: 'live',
    },
    {
      title: 'Completed',
      key: 'completed',
    },
    {
      title: 'No Show',
      key: 'passenger_not_available',
    },
    {
      title: 'Cancelled',
      key: 'cancelled',
    },
  ]);

  const tab_ref = useRef(null);

  const getList = async () => {
    try {
      const res = await JOBS_LIST({
        page: pagination.current.page,
        data: {
          search: '',
          job_status: selectedTab == 0 ? undefined : tabs[selectedTab].key,
        },
      });

      if (!!res && res.code == 200) {
        setlist(
          pagination.current.page == 0 ? res.jobs : [...list, ...res.jobs],
        );

        const updatedTabs = tabs.map(tab => {
          const key = tab.key ?? 'all';
          return {
            ...tab,
            count: res?.job_status_counts?.[key] ?? 0,
          };
        });

        setTabs(updatedTabs);

        let length =
          pagination.current.page == 0
            ? res.jobs.length
            : list.length + res.jobs.length;

        if (length < res?.count) {
          pagination.current.page++;
          pagination.current.canLoadMore = true;
        } else {
          pagination.current.canLoadMore = false;
        }
      }
    } catch (e) {
      console.log(e);
    } finally {
      setLoading({overall: false, refreshing: false, pagination: false});
    }
  };

  const callBack = tab => {
    console.log('call back call');
    setLoading({...loading, overall: true}), setSelectedTab(tab);
    getList();
  };

  useEffect(() => {
    setlist([]);
    setLoading({...loading, overall: true});
    getList();
  }, [selectedTab]);

  const onRefresh = () => {
    pagination.current.page = 0;
    pagination.current.canLoadMore = false;

    setLoading({...loading, refreshing: true});
    getList();
    return null;
  };

  const tabsViews = () => {
    return (
      <FlatList
        data={tabs}
        style={{
          maxHeight: 45,
          overflow: 'hidden',
          marginVertical: 10,
          backgroundColor: colors.white,
          marginHorizontal: 10,
          borderRadius: 5,
          paddingVertical: 5,
        }}
        ref={tab_ref}
        KeyExtractor={(_, index) => index.toString()}
        horizontal
        contentContainerStyle={{paddingHorizontal: 5}}
        showsHorizontalScrollIndicator={false}
        renderItem={({item, index}) => {
          const active = index == selectedTab;
          return (
            <Pressable
              onPress={() => {
                tab_ref?.current?.scrollToIndex({
                  index: index,
                  animated: true,
                  viewPosition: 0.5,
                });
                pagination.current.page = 0;
                pagination.current.canLoadMore = false;
                // setlist([]);
                setSelectedTab(index);
              }}
              style={{
                borderRadius: 7,
                paddingHorizontal: 20,
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor:
                  index == selectedTab ? colors.primary : undefined,
              }}>
              <Regular
                fontFamily="b"
                color={index == selectedTab ? colors.white : undefined}>
                {item.title}
              </Regular>
              <Description color={active ? colors.white : 'gray'}>
                {item?.count || 0}
              </Description>
            </Pressable>
          );
        }}
      />
    );
  };

  async function loadMore() {
    if (pagination.current.canLoadMore && pagination.current.page != 0) {
      pagination.current.canLoadMore = false;
      setLoading({...loading, pagination: true});
      getList();
    }
  }

  return (
    <RootView isInBottomTab paddingHorizontal={0}>
      <MyHeader
        redDot={user?.unread_notifications_count > 0}
        showDrawer
        hideBackButton
        title="Jobs"
        showNotificationIcon
        rightIconOnPress={() => navigation.navigate(routes.notificationList)}
      />
      {tabsViews()}
      <Flex flex={1}>
        <Flex flex={1}>
          <FlatList
            data={list}
            refreshControl={
              <MyRefreshingControl
                refreshing={loading.refreshing}
                onRefresh={onRefresh}
              />
            }
            renderItem={({item, index}) => (
              <JobView
                item={item}
                index={index}
                from="jobs"
                callBack={callBack}
                tab={selectedTab}
              />
            )}
            showsVerticalScrollIndicator={false}
            onEndReached={loadMore}
            ListFooterComponent={
              <FooterLoader isVisible={loading.pagination} />
            }
            ListEmptyComponent={!loading.overall && <EmptyView />}
            contentContainerStyle={{paddingHorizontal: 10, paddingBottom: 50}}
          />
        </Flex>
      </Flex>

      <MyLoader enable={loading.overall && !loading.refreshing} />
    </RootView>
  );
};

export default JobList;
