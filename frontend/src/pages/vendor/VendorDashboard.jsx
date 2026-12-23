import { Package, ShoppingCart, IndianRupee, Clock, ReceiptSwissFranc } from "lucide-react";

const VendorDashboard = () => {
    const stats = [
        {
            title: "Total Products",
            value: 0,
            icon: Package,
            color: "bg-blue-500",
        },
        {
            title: "Total Orders",
            value: 0,
            icon: ShoppingCart,
            color: "bg-green-500",
        },
        {
            title: "Total Earnings",
            value: "₹0",
            icon: IndianRupee,
            color: "bg-purple-500",
        },
        {
            title: "Pending Orders",
            value: 0,
            icon: Clock,
            color: "bg-orange-500",
        },
    ];

    return (
    <div>
      <h1 className="mb-2 text-3xl font-bold text-gray-800">
        Vendor Dashboard
      </h1>

      <p className="mb-8 text-gray-500">
        Welcome to your shop management dashboard.
      </p>

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="flex items-center gap-4 rounded-xl bg-white p-6 shadow"
            >
              <div className={`${stat.color} rounded-lg p-3 text-white`}>
                <Icon size={25} />
              </div>

              <div>
                <p className="text-sm text-gray-500">
                  {stat.title}
                </p>

                <h2 className="text-2xl font-bold text-gray-800">
                  {stat.value}
                </h2>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default VendorDashboard;
