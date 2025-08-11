import { db } from "@/lib/prisma";
import { CarsList } from "./_components/car-list";

export const metadata = {
  title: "Cars | Vehiql Admin",
  description: "Manage cars in your marketplace",
};

export default async function CarsPage() {
  const cars = await db.car.findMany();

  // Serialize ALL Decimal and Date fields
  const plainCars = cars.map((car) => ({
    ...car,
    price: car.price?.toNumber?.() ?? null,
    mileage: car.mileage?.toNumber?.() ?? null,
    createdAt: car.createdAt?.toISOString() ?? null,
    updatedAt: car.updatedAt?.toISOString() ?? null,
  }));

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Cars Management</h1>
      <CarsList cars={plainCars} />
    </div>
  );
}
