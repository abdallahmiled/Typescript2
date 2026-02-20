import React, { Component } from 'react';

// 1️⃣ تعريف نوع الـ props
// هنا ما عناش props، لذلك نخليها فارغة
interface CounterProps {}

// 2️⃣ تعريف نوع الـ state
// لازم نحدد نوع count
interface CounterState {
  count: number;
}

// 3️⃣ تعريف الـ Class Component مع تحديد أنواع props و state
class Counter extends Component<CounterProps, CounterState> {

  // 4️⃣ تحديد نوع الـ state
  state: CounterState = {
    count: 0
  };

  // 5️⃣ تعريف الدالة increment مع تحديد أنها لا تُرجع شيء (void)
  increment = (): void => {
    this.setState({ count: this.state.count + 1 });
  };

  // 6️⃣ Render method
  render() {
    return (
      <div>
        <p>Count : {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

// 7️⃣ تصدير الـ component
export default Counter;
