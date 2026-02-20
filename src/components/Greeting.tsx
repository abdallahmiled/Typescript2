import React from 'react';

// 1️⃣ تعريف نوع الـ props
// هنا نقول إنو الـ component يستقبل name من نوع string
interface GreetingProps {
  name: string;
}

// 2️⃣ تعريف الـ Functional Component مع تحديد نوع الـ props
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return (
    <div>
      Bonjour, {name} !
    </div>
  );
};

// 3️⃣ تصدير الـ component
export default Greeting;
