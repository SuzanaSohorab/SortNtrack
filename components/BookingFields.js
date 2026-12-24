import { SLOTS, tomorrow } from "@/lib/constants";

// Inputs shared by "new booking" and "edit booking"
export default function BookingFields({ values = {} }) {
  return (
    <>
      <input className="input" type="date" name="date" min={tomorrow()} defaultValue={values.date} required />
      <select className="input" name="slot" defaultValue={values.slot || SLOTS[0]}>
        {SLOTS.map((slot) => <option key={slot}>{slot}</option>)}
      </select>
      <input className="input" name="address" placeholder="Pickup address" minLength={10} maxLength={200} defaultValue={values.address} required />
      <input className="input" name="phone" placeholder="01XXXXXXXXX" pattern="01[3-9][0-9]{8}" defaultValue={values.phone} required />
    </>
  );
}
