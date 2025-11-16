import Card from "./Card";
import Header from "./Header";
import Footer from "./Footer";
export default function App() {
  return (
    <div>
      <Header></Header>
      <div className="cards">
        <Card
          price="100 р"
          title="Товар 1"
          text="Описание товара 1"
          img="https://img.restoclub.ru/uploads/place/f/5/5/2/f5524afd8989780b62b556bb3ac07185_w958_h835--big.jpg"
        ></Card>
        <Card
          price="200 р"
          title="Товар 2"
          text="Описание товара 2"
          img="https://avatars.mds.yandex.net/i?id=dc2eae72e260198165878d6b2e8d802c_l-12588376-images-thumbs&n=13"
        ></Card>
        <Card
          price="300 р"
          title="Товар 3"
          text="Описание товара 3"
          img="https://avatars.mds.yandex.net/i?id=17052081591b5507c9514c93238bf87e_l-9147032-images-thumbs&n=13"
        ></Card>
        <Card
          price="400 р"
          title="Товар 4"
          text="Описание товара 4"
          img="https://avatars.mds.yandex.net/i?id=b13b38d5c33e42471a25633706964b05_l-9052188-images-thumbs&n=13"
        ></Card>
        <Card
          price="500 р"
          title="Товар 5"
          text="Описание товара 5"
          img="https://avatars.mds.yandex.net/i?id=9a75110f6b03d0d45132fa0b9a1c14ca_l-10099509-images-thumbs&n=13"
        ></Card>
        <Card
          price="600 р"
          title="Товар 6"
          text="Описание товара 6"
          img="https://i.pinimg.com/736x/aa/66/dc/aa66dc5878e5bb48f91e21706a726051.jpg"
        ></Card>
      </div>
      <Footer></Footer>
    </div>
  );
}
