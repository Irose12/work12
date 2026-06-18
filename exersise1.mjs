const orders = [
  { id: 1, customer: "Ana", total: 120, paid: true },
  { id: 2, customer: "Ben", total: 80, paid: false },
  { id: 3, customer: "Ana", total: 200, paid: true },
  { id: 4, customer: "Cleo", total: 50, paid: true },
  { id: 5, customer: "Ben", total: 300, paid: false },
];

const uniqueCustomers = [...new Set(orders.map(order => order.customer))];

console.log(uniqueCustomers);

const paidRevenue = orders
  .filter(order => order.paid)
  .reduce(
    (sum, order) => sum + order.total,
    0
  );

console.log(paidRevenue);

const orderCounts = orders.reduce(
  (counts, order) => {

    counts[order.customer] =
      (counts[order.customer] || 0) + 1;

    return counts;

  },
  {}
);

console.log(orderCounts);
const highestOrder = orders.reduce(
  (highest, order) =>
    order.total > highest.total
      ? order
      : highest
);

console.log(highestOrder);
const sortedOrders = [...orders].sort(
  (a, b) => b.total - a.total
);

console.log(sortedOrders);