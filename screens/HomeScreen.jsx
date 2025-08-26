import { useState } from "react";
import { View, Text, Switch, Pressable, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { PlusIcon, XMarkIcon } from "react-native-heroicons/solid";
import Animated, {
  FadeInDown,
  FadeInUp,
  FadeOut,
  LinearTransition,
} from "react-native-reanimated";

const weekDays = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Satuday",
  "Sunday",
];

const _spacing = 10;
const _color = "#D4D4D4FF";
const _borderRadius = 16;
const _startHour = 8;
const _damping = 14;
const _entering = FadeInDown.springify().damping(_damping);
const _exiting = FadeOut.springify().damping(_damping);
const _layout = LinearTransition.springify().damping(_damping);
const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const HourBlock = ({ block }) => {
  return (
    <View
      // style={{
      //   borderWidth: 1,
      //   borderColor: _color,
      //   borderRadius: _borderRadius - _spacing,
      //   flex: 1,
      //   alignItems: "center",
      //   justifyContent: "center",
      //   paddingVertical: _spacing / 4,
      // }}

      className="flex-1 border items-center justify-center py-[2.4px] border-gray-300 rounded-xl"
    >
      <Text>
        {block > 9 ? block : `0${block}`}:00{" "}
        {block > 11 && block < 24 ? "PM" : "AM"}
      </Text>
    </View>
  );
};

const DayBlock = () => {
  const [hours, setHours] = useState([_startHour]);
  return (
    <Animated.View
      entering={_entering}
      exiting={_exiting}
      layout={_layout}
      style={{
        gap: _spacing,
      }}
    >
      {hours.map((hour) => (
        <Animated.View
          entering={_entering}
          exiting={_exiting}
          layout={_layout}
          key={`hour-${hour}`}
          style={{ flexDirection: "row", gap: _spacing, alignItems: "center" }}
        >
          <Text>From: </Text>
          <HourBlock block={hour} />
          <Text>To:</Text>
          <HourBlock block={hour + 1} />
          <Pressable
            onPress={() => {
              setHours((prev) => [...prev.filter((k) => k !== hour)]);
            }}
          >
            <View
              // style={{
              //   backgroundColor: _color,
              //   height: 24,
              //   aspectRatio: 1,
              //   alignItems: "center",
              //   justifyContent: "center",
              //   borderRadius: _borderRadius - _spacing,
              // }}
              style={{ backgroundColor: _color }}
              className="h-6 aspect-square items-center justify-center rounded-md"
            >
              <XMarkIcon size={14} color={"#555"} />
            </View>
          </Pressable>
        </Animated.View>
      ))}
      <AnimatedPressable
        layout={_layout}
        onPress={() => {
          if (hours.length === 0) {
            setHours([_startHour]);
            return;
          }

          setHours((prev) => [...prev, prev[prev.length - 1] + 1]);
        }}
      >
        <View
          style={{
            backgroundColor: _color,
          }}
          // style={{
          //   flexDirection: "row",
          //   gap: _spacing / 2,
          //   padding: _spacing,
          //   borderRadius: _borderRadius - _spacing / 4,
          //   backgroundColor: _color,
          //   justifyContent: "center",
          //   alignItems: "center",
          //   marginBottom: _spacing / 2,
          // }}

          className="flex-row gap-1.5 bg-gray-300 justify-center p-4 rounded-full items-center"
        >
          <PlusIcon size={18} color={"#333"} />
          <Text style={{ fontSize: 14, color: "#333" }}>Add more</Text>
        </View>
      </AnimatedPressable>
    </Animated.View>
  );
};

const Day = ({ day }) => {
  const [isOn, setIsOn] = useState(false);
  return (
    <Animated.View
      layout={_layout}
      style={{ backgroundColor: isOn ? "transparent" : _color }}
      // style={{
      //   borderWidth: 1,
      //   borderColor: _color,
      //   borderRadius: _borderRadius,
      //   padding: _spacing,
      //   backgroundColor: isOn ? "transparent" : _color,
      //   gap: _spacing,
      // }}

      className="border border-gray-300 p-4 bg-gray-100 rounded-3xl gap-4"
    >
      <View
        style={{
          alignItems: "center",
          justifyContent: "space-between",
          flexDirection: "row",
        }}
      >
        <Text>{day}</Text>
        <Switch
          value={isOn}
          onValueChange={(value) => setIsOn(value)}
          trackColor={{ true: "#666" }}
          style={{
            transformOrigin: ["100%", "50%", 0],
            transform: [
              {
                scale: 0.9,
              },
            ],
          }}
        />
      </View>
      {isOn && <DayBlock />}
    </Animated.View>
  );
};

const HomeScreen = () => {
  return (
    <SafeAreaView>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View className="p-4 gap-4">
          {weekDays.map((day) => {
            return <Day day={day} key={`day-${day}`} />;
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default HomeScreen;
