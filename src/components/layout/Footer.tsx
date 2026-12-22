import Image from "next/image";
import styles from "./Footer.module.css";

const columns = [
  { title: "المنصة", lines: ["الرحلة · الأسعار · المقارنة · المستشار"] },
  { title: "قانوني", lines: ["الشروط · الخصوصية · سياسة البيانات"] },
  { title: "بيانات المنصة", lines: ["[رقم السجل التجاري]", "[رقم الترخيص]"] },
];

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div>
          <h2>
            <Image src="/logo/logo.png" alt="" width={36} height={36} />
            مستثمر
          </h2>
          <p>
            منصة إرشادية تساعد المستثمر على فهم تكلفة مشروعه وخطواته. لا تُصدر التراخيص، وتحيلك
            للبوابات الرسمية عند التنفيذ.
          </p>
        </div>
        {columns.map((column) => (
          <div key={column.title}>
            <h3>{column.title}</h3>
            {column.lines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        ))}
      </div>
    </footer>
  );
}
