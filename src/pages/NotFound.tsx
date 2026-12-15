import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="container py-24">
      <h1 className="text-[44px]">Η σελίδα δεν υπάρχει</h1>
      <p className="mt-3 text-mute">Ίσως άλλαξε διεύθυνση. Από την αρχική θα βρείτε τιμές, ωράριο και τηλέφωνο.</p>
      <Link to="/" className="btn-gold mt-8">Πίσω στην αρχική</Link>
    </section>
  );
}
