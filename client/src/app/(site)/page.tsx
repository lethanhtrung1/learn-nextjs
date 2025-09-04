import productApiRequest from "@/ApiRequest/product";
import Homepage from "@/components/pages/home-page";
import { Fragment } from "react";

export default async function Home() {
    const data = await productApiRequest.getAll();

    return (
        <Fragment>
            <Homepage data={JSON.stringify(data)} />
        </Fragment>
    );
}
