import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  GestureResponderEvent,
} from "react-native";
import Slider from "@react-native-community/slider";

// Define the props interface
interface CurrencyInputProps {
  value?: number;
  onValueChange?: (value: number) => void;
  minAmount?: number;
  maxAmount?: number;
  label?: string;
}

const CurrencyInputWithSlider: React.FC<CurrencyInputProps> = ({
  value,
  onValueChange,
  minAmount = 10000,
  maxAmount = 150000,
  label = "Price Range"
}) => {
  const [isDropdownVisible, setDropdownVisible] = useState<boolean>(false);
  const [localAmount, setLocalAmount] = useState<number>(value || 50000);

  // Handle changes from external value prop
  React.useEffect(() => {
    if (value !== undefined && value !== localAmount) {
      setLocalAmount(value);
    }
  }, [value]);

  const handleAmountChange = (text: string) => {
    // Remove any non-numeric characters
    const numericText = text.replace(/[^0-9]/g, '');
    const num = parseInt(numericText) || 0;
    
    if (num >= minAmount && num <= maxAmount) {
      setLocalAmount(num);
      if (onValueChange) {
        onValueChange(num);
      }
    }
  };

  const handleSliderChange = (newValue: number) => {
    setLocalAmount(newValue);
    if (onValueChange) {
      onValueChange(newValue);
    }
  };

  const handleOverlayPress = (event: GestureResponderEvent) => {
    if (event.target === event.currentTarget) {
      setDropdownVisible(false);
    }
  };

  return (
    <View style={styles.container}>
      {/* Input Section */}
      <View style={styles.inputContainer}>
        <Text style={styles.rangeLabel}>{label}</Text>
        <TextInput
          style={styles.amountInput}
          keyboardType="numeric"
          value={'$' + String(localAmount)}
          onChangeText={(text) => handleAmountChange(text)}
        />
      </View>

      {/* Custom Track for Slider */}
      <View style={styles.sliderContainer}>
        {/* Background track */}
        <View style={styles.sliderTrack} />
        
        {/* Filled track (dynamically sized based on value) */}
        <View 
          style={[
            styles.filledTrack, 
            { 
              width: `${((localAmount - minAmount) / (maxAmount - minAmount)) * 100}%` 
            }
          ]} 
        />
        
        {/* Actual slider (transparent tracks, just for the thumb and functionality) */}
        <Slider
          style={styles.slider}
          minimumValue={minAmount}
          maximumValue={maxAmount}
          step={100}
          value={localAmount}
          onValueChange={handleSliderChange}
          minimumTrackTintColor="transparent"
          maximumTrackTintColor="transparent"
          thumbTintColor="#FFC83E"
        />
      </View>

      {/* Labels */}
      {/* <View style={styles.labelsContainer}>
        <Text style={styles.label}>Min (${minAmount})</Text>
        <Text style={styles.label}>Max (${maxAmount})</Text>
      </View> */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    borderRadius: 10,
    backgroundColor: 'white',
  },
  inputContainer: {
    flexDirection: "row",
    justifyContent: 'space-between',
    alignItems: "center",
    borderRadius: 8,
  },
  rangeLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
  },
  amountInput: {
    flex: 1,
    fontSize: 16,
    maxWidth: 100,
    textAlign: 'right',
    color: '#1D262F',
    fontWeight: '500',
  },
  overlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "black",
  },
  sliderContainer: {
    marginTop: 10,
    position: 'relative',
    height: 30,
    justifyContent: 'center',
  },
  sliderTrack: {
    position: 'absolute',
    width: '100%',
    height: 6,  // This controls the thickness of the track
    backgroundColor: '#ddd',
    borderRadius: 3,
  },
  filledTrack: {
    position: 'absolute',
    height: 6,  // Same height as sliderTrack
    backgroundColor: '#FFC83E',
    borderRadius: 3,
    left: 0,
  },
  slider: {
    width: '100%',
    height: 30,
  },
  labelsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 5,
  },
  label: {
    fontSize: 14,
    color: "#888",
  },
});

export default CurrencyInputWithSlider;