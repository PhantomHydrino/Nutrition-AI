import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import Input from '../components/Input';
import Button from '../components/Button';
import GtaLoading from '../components/GtaLoading';

import { updateHealthProfile } from '../api/health';

export default function HealthProfileSetupPage() {
  const navigate = useNavigate();

  const [age, setAge] = useState('');
  const [gender, setGender] = useState('');

  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');

  const [activity, setActivity] = useState('');

  const [country, setCountry] = useState('');
  const [dietType, setDietType] = useState('');
  const [foodExclusions, setFoodExclusions] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setLoading(true);
    try {
      await updateHealthProfile({
        age: Number(age),

        gender: gender.toLowerCase(),

        height: Number(height),

        weight: Number(weight),

        activity_level: activity.toLowerCase(),

        country: country.toLowerCase(),
        diet_type: dietType.toLowerCase(),
        food_exclusions: foodExclusions,
      });

      navigate('/dashboard');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <GtaLoading show={loading} text="UPDATING RAP SHEET" />
      <h2>Complete Your Health Profile</h2>

      <Input label="Age" value={age} onChange={setAge} type="number" />

      <Input
        label="Gender"
        value={gender}
        onChange={setGender}
        placeholder="Select gender"
        options={[
          { label: 'Male', value: 'male' },
          { label: 'Female', value: 'female' },
        ]}
      />

      <Input label="Height (cm)" value={height} onChange={setHeight} type="number" />

      <Input label="Weight (kg)" value={weight} onChange={setWeight} type="number" />

      <Input
        label="Activity Level"
        value={activity}
        onChange={setActivity}
        placeholder="Select activity level"
        options={[
          { label: 'Sedentary', value: 'sedentary' },
          { label: 'Light', value: 'light' },
          { label: 'Moderate', value: 'moderate' },
          { label: 'Active', value: 'active' },
          { label: 'Very Active', value: 'very_active' },
        ]}
      />

      <Input label="Country" value={country} onChange={setCountry} placeholder="e.g. India, USA, UK" />

      <Input
        label="Diet Type"
        value={dietType}
        onChange={setDietType}
        placeholder="Select diet type"
        options={[
          { label: 'Vegan', value: 'vegan' },
          { label: 'Vegetarian', value: 'vegetarian' },
          { label: 'Non-Vegetarian', value: 'non_vegetarian' },
        ]}
      />

      <Input
        label="Foods to Exclude"
        value={foodExclusions}
        onChange={setFoodExclusions}
        placeholder="e.g. beef, pork, shellfish"
      />

      <Button onClick={submit} variant="primary">
        Save Profile
      </Button>
    </div>
  );
}