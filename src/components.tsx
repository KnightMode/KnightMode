```typescript
import React from 'react';

interface ProfileProps {
  name: string;
  age: number;
  email: string;
  description?: string;
}

const Profile: React.FC<ProfileProps> = ({ name, age, email, description }) => {
  return (
    <div className="profile">
      <h2>{name}</h2>
      <p>Age: {age}</p>
      <p>Email: {email}</p>
      {description && <p className="description">{description}</p>}
    </div>
  );
};

export default Profile;
```