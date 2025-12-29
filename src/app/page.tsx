import Image from "next/image";

export default function HomePage() {
  return (
    <div className="max-w-6xl mx-auto text-center">
      <h2 className="text-3xl font-bold mb-4">Welcome to Our School</h2>
      <p className="mb-6 text-gray-700">
        Our school provides quality education and strong moral values.
      </p>

      <Image
        src="/school.jpg"
        alt="School Image"
        width={600}
        height={400}
        className="mx-auto rounded-lg shadow-lg"
      />
    </div>
  );
}
