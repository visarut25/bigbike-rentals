import { supabase } from "@/lib/supabase";

export default async function Home() {
  const { data: bikes } = await supabase
    .from("bikes")
    .select("*")
    .order("created_date", { ascending: false });

  return (
    <main>

      {/* HEADER */}
      <header style={{
        background:"#111",
        color:"white",
        padding:"20px",
        textAlign:"center"
      }}>
        <h1>Phuket BigBike Rental</h1>
        <p>BigBike Rental in Phuket</p>
      </header>


      {/* HERO */}
      <section style={{
        padding:"60px",
        textAlign:"center",
        background:"#f5f5f5"
      }}>
        <h2>เช่า BigBike คุณภาพดี</h2>
        <p>ขี่เที่ยวภูเก็ตอย่างมีสไตล์</p>

        <a
          href="https://line.me"
          target="_blank"
          style={{
            display:"inline-block",
            marginTop:"20px",
            padding:"10px 20px",
            background:"#06c755",
            color:"white",
            textDecoration:"none"
          }}
        >
          จองผ่าน LINE
        </a>
      </section>

      {/* BIKE GALLERY */}
      <section style={{
        padding:"40px",
        textAlign:"center"
      }}>
      <div>
        <h1>BigBike Rental</h1>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(250px,1fr))",
            gap: "20px",
            marginTop: "30px",
          }}
        >
          {bikes?.map((bike) => (
            <div
              key={bike.id}
              style={{
                border: "1px solid #ddd",
                borderRadius: "10px",
                padding: "10px",
              }}
            >
              <img
                src={bike.image}
                style={{
                  width: "100%",
                  height: "200px",
                  objectFit: "cover",
                  borderRadius: "8px",
                }}
              />

              <h3>{bike.name}</h3>

              <p>{bike.price} บาท / วัน</p>

              <p>{bike.description}</p>
            </div>
          ))}
      </div>
    </div>

      </section>


      {/* MAP */}
      <section style={{
        padding:"40px",
        background:"#f5f5f5",
        textAlign:"center"
      }}>

        <h2>ที่ตั้งร้าน</h2>

        <iframe
          src="https://maps.google.com/maps?q=phuket&t=&z=13&ie=UTF8&iwloc=&output=embed"
          width="100%"
          height="300"
        />

      </section>


      {/* CONTACT */}
      <section style={{
        padding:"40px",
        textAlign:"center"
      }}>

        <h2>ติดต่อเรา</h2>

        <p>📞 Phone: 08X-XXX-XXXX</p>
        <p>💬 Line: @bigbike</p>
        <p>📍 Phuket Thailand</p>

      </section>

    </main>
  );
}