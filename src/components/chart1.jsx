import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Jan', Conferences: 20, Sessions: 50 },
  { name: 'Fev', Conferences: 30, Sessions: 8 },
  { name: 'Mar', Conferences: 10, Sessions: 80 },
  { name: 'Avr', Conferences: 30, Sessions: 38 },
  { name: 'Mai', Conferences: 18, Sessions: 48 },
];

const LineC = () => {
  return (
    <>
    <ResponsiveContainer width="100%" height="100%" >
      <LineChart style={{fontSize: '0.7rem'}} data={data} margin={{ top: 6, right: 30, left: -22, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />3
        
        <Tooltip />
        <Legend />
        <Line type="monotone" dataKey="Conferences" stroke="#ff6f52" activeDot={{ r: 8 }} />
        <Line type="monotone" dataKey="Sessions" stroke="#ffffff" />
      </LineChart>
    </ResponsiveContainer>
    </>
  );
};

export default LineC;