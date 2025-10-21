

interface RenderedListProps {
    electronics: any[];
    clothing: any[];
    homeGoods: any[];
    resourceName: string;
    dataToRender: any;
};

const RenderedList = ({ electronics, clothing, homeGoods , resourceName, dataToRender: ProductInfoCom }: RenderedListProps) => {
  return (
    <div>
        <div>
        {electronics.map((item, i) => (
            <ProductInfoCom key={i} {...{ [resourceName]: item }} />
        ))}
        </div>

        <br/>

        <div>
            {clothing.map((item, i) => (
            <ProductInfoCom key={i} {...{ [resourceName]: item }} />
        ))}
        </div>

        <br/>

        <div>
            {homeGoods.map((item, i) => (
            <ProductInfoCom key={i} {...{ [resourceName]: item }} />
        ))}
        </div>
    </div>
  )
}

export default RenderedList