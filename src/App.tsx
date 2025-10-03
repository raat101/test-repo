import { useEffect, useState, type FC } from "react"

const App: FC = () => {

    const [count, setCount] = useState(0)

    // add one to count
    const handelIncriment = () => {
        setCount(count + 1)
    }

    // sub one from count
    const handelDecriment = () => {
        setCount(count - 1)
    }

    // reset to default
    const handelReset = () => {
        setCount(count)
    }

    useEffect(() => {
        // log whenever count change
        console.log(count);
    }, [])

    return <div>

        <div>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequatur, sint. Explicabo commodi facilis, excepturi aliquam labore nobis et incidunt quidem repudiandae atque, obcaecati accusantium cupiditate recusandae cum ducimus, amet harum.</p>
            <p>Aperiam, odio inventore harum autem unde pariatur nisi iure alias dolorem iusto hic quidem provident ipsum quasi debitis aliquam molestiae in beatae perspiciatis at laboriosam ducimus. Laudantium accusamus voluptates sapiente.</p>
            <p>Alias ullam corrupti doloribus itaque dicta, minima soluta aspernatur, labore suscipit quod qui molestiae nulla recusandae impedit blanditiis natus, quos est voluptatum quae! Aut, molestias possimus. Similique adipisci saepe ea.</p>
            <p>Neque doloremque dolorem nesciunt voluptatum, debitis at impedit dignissimos ducimus, corrupti ipsa quaerat, molestiae sunt! Labore blanditiis doloribus dolorem eum magni, magnam, doloremque incidunt commodi voluptas ipsum ut id nulla.</p>
            <p>Veniam, vero. Mollitia delectus molestias voluptatem sed assumenda, incidunt doloribus. Ab rem ut sunt a temporibus sapiente amet provident perferendis, aut voluptas modi accusantium! Debitis, explicabo ipsa. Deserunt, nam illo?</p>
            <p>Nostrum porro amet aliquam sunt laboriosam repellat reprehenderit vel fuga nulla voluptate deserunt hic, illo vero qui aliquid voluptatibus aut in rem fugit. Suscipit dolores pariatur temporibus? Odio, aperiam esse?</p>
            <p>Placeat, quibusdam aut laboriosam ab a ad quisquam non laudantium cupiditate praesentium vero nesciunt nam ullam, ipsum dignissimos nihil assumenda culpa odit, officiis consequatur vitae? Pariatur voluptatum eaque ea quis.</p>
            <p>Odit amet tempora ipsa ex beatae. Quo ab, non autem nemo hic, qui quas eligendi dolor atque doloribus, ex dolores alias quasi? Maiores laborum sapiente voluptatum voluptatibus voluptatem alias rem?</p>
            <p>Eaque in enim quia, deleniti magnam at iste commodi ad dolor alias cupiditate nemo, dignissimos similique, impedit et natus numquam debitis beatae quasi ipsa delectus cum ratione. Dolore, velit architecto.</p>
            <p>Aut repellendus iste praesentium, accusantium iusto officiis similique mollitia voluptas earum dolores veniam illo? Mollitia commodi repellat dicta optio. Fugiat, libero nulla? Corporis, tempora in reprehenderit quisquam modi repellendus voluptates.</p>
            <p>Placeat nemo tenetur enim vero vel ab temporibus minima harum ex cumque hic quod, adipisci fuga autem iusto sint saepe possimus ipsum veniam, obcaecati doloribus quam et similique magni! Necessitatibus?</p>
            <p>Repellendus velit iste quibusdam sint blanditiis expedita delectus autem eos. Nostrum hic ab iure pariatur vitae dolores, exercitationem ex accusamus, doloremque esse, excepturi eius perspiciatis distinctio numquam commodi asperiores placeat?</p>
            <p>Inventore est similique ex quod temporibus voluptas recusandae quae eius numquam ratione quisquam voluptatibus at quasi error rem deleniti, adipisci quaerat. Laudantium totam ad fuga, sapiente natus minus molestias id.</p>
            <p>Reprehenderit, placeat nisi dignissimos, velit veniam corrupti ducimus omnis aliquam saepe neque accusantium itaque exercitationem eligendi officia quam eveniet. Voluptate aspernatur quidem magni ipsa, aliquid odit eos praesentium nostrum minus!</p>
            <p>Corporis expedita perferendis tempora eum rem facilis dicta in architecto minus quasi ea, iure maxime ex blanditiis maiores adipisci dolorem. Cupiditate consequuntur natus consectetur quibusdam quas quaerat fuga praesentium error.</p>
            <p>Id quam ut sapiente quaerat pariatur repellat, hic sed qui! Laboriosam illo, quas alias debitis officiis laudantium velit quos qui quis in quod corrupti explicabo eius. Consectetur ad aut delectus.</p>
            <p>Facilis inventore iusto incidunt mollitia culpa. Ad dignissimos aliquid dolorum commodi beatae. Expedita officiis perferendis error quia odit repellendus, incidunt nulla, odio repellat, amet qui eum ullam ipsum cumque magnam?</p>
            <p>Deleniti est nemo amet animi molestiae, soluta minus totam molestias iure aliquid quam dolor culpa sequi repellendus id delectus temporibus explicabo consequatur inventore officiis quo voluptatum libero commodi? Incidunt, unde!</p>
            <p>Sint illum hic consequatur praesentium! Corporis mollitia sit labore ipsum eum unde commodi alias est ipsa facere rem, atque pariatur voluptas dicta reprehenderit officia nihil neque. Aliquam corrupti rerum sapiente.</p>
            <p>Consequatur, quisquam? Assumenda dicta doloribus veritatis ad quos quam perspiciatis, fuga iure omnis? Odio dignissimos saepe, distinctio minus dolor quod corporis nihil eos numquam voluptate, voluptatibus rerum delectus earum hic.</p>
            <p>Earum nihil voluptates dignissimos asperiores assumenda, exercitationem minima quo consequuntur distinctio eius atque laudantium molestiae odit porro tempora aut accusamus illum. Rerum quisquam suscipit dolorem atque voluptates at reprehenderit repudiandae.</p>
            <p>Voluptates, molestiae aut obcaecati laboriosam tempore nulla, blanditiis quasi consequuntur debitis porro impedit quo reiciendis voluptatibus sint exercitationem eaque expedita rerum ex tenetur omnis. Maxime molestiae nobis porro fugiat quaerat!</p>
            <p>Tenetur quas nesciunt dolores autem aliquid ex eaque possimus saepe, fugit animi blanditiis eos quo ad dolore, rerum aperiam soluta sed? Officia suscipit necessitatibus pariatur quaerat quis doloremque libero modi?</p>
            <p>Nisi nam excepturi, dolor reiciendis expedita reprehenderit, at ipsa cumque debitis, blanditiis dolorum earum culpa perferendis quo fugiat pariatur? Nihil necessitatibus voluptatum recusandae provident saepe, sapiente ab quod aperiam libero?</p>
            <p>Omnis corrupti enim reiciendis minima eos ad doloremque quae magnam molestiae eveniet ullam nulla soluta quod quos, veritatis dolor officiis natus porro molestias minus fugit magni error. Neque, doloremque voluptatibus?</p>
            <p>Et in dolorem deleniti aliquam incidunt unde dignissimos, eos deserunt! Unde labore dolorum blanditiis fugit, dolor quibusdam quae maxime sapiente id, modi possimus porro soluta error deserunt sint alias vitae!</p>
            <p>Ipsa voluptates nam quas, aut laboriosam veritatis, id necessitatibus amet perspiciatis, eligendi nesciunt blanditiis quo dolore harum! Blanditiis odit beatae cupiditate reprehenderit repudiandae ex voluptate id fugit animi, aliquam a.</p>
            <p>Ratione blanditiis natus molestias recusandae nihil est dolores culpa laborum in voluptatem odit tempore placeat ex explicabo reprehenderit ducimus sint impedit esse rem, rerum consequatur vitae dicta. Amet, sint nam?</p>
            <p>Atque, omnis iusto quasi officiis harum, quaerat sapiente dolor laudantium repellendus doloribus assumenda tempora quos molestiae ab magnam beatae unde nisi tenetur officia eaque eveniet. Iusto reprehenderit atque sit natus.</p>
            <p>Similique libero dicta reprehenderit iusto sunt. Fugit voluptatem ad illo, natus mollitia totam facere, dolor eius praesentium expedita magni inventore, ea culpa tempore perspiciatis? Illo sint perferendis recusandae qui dolores?</p>
            <p>Quidem eligendi ipsa qui illum, itaque illo, nobis saepe, voluptatem laboriosam possimus cumque ab nihil iste culpa! Voluptates rem repellendus quidem, praesentium natus asperiores esse mollitia consequuntur, illum necessitatibus dolor!</p>
            <p>Voluptatibus error vero facere, porro eum omnis inventore enim consequuntur ut consequatur fuga magnam natus sunt deserunt cum debitis a nulla voluptatum blanditiis modi delectus amet? Libero aliquid quam dicta?</p>
            <p>Possimus rem quibusdam corrupti vitae ipsa impedit atque modi odio, harum at dolores nihil deserunt sequi ut, nobis alias adipisci sit recusandae repudiandae incidunt? Labore odit nisi animi. Vitae, commodi!</p>
            <p>Consequuntur quasi consectetur molestiae voluptates officiis commodi minima enim ea dolores sequi, ipsam ratione nostrum nisi ipsa fuga, aliquam delectus illo asperiores deleniti odit hic. Magnam officia distinctio deserunt assumenda!</p>
            <p>Quae voluptas blanditiis quam qui. Eius accusantium quasi vero deserunt eum doloremque totam iure obcaecati, dolorum officia est quaerat repudiandae perferendis quos voluptate commodi, illo unde, quo molestias eligendi! Fugit?</p>
            <p>Culpa illum nulla voluptas quibusdam ad, provident deleniti fugiat ipsam totam perspiciatis quod alias sapiente, vitae dolore tempora quidem dolorum quis ea veritatis! Porro expedita enim laudantium adipisci magnam ex.</p>
            <p>Nostrum porro facilis magnam quis et ex, sapiente quisquam impedit sint nihil aperiam voluptatem dignissimos perferendis non, saepe provident assumenda id? Velit asperiores nihil dolorem dicta tempora exercitationem reiciendis commodi.</p>
            <p>Nesciunt inventore ratione reprehenderit maiores delectus dolor cumque modi excepturi, illo officiis nulla accusantium explicabo, soluta nobis numquam, quis minus? Ducimus eligendi commodi dolor vitae. Inventore laborum corrupti maiores deserunt!</p>
            <p>Possimus quia accusamus, neque nemo quasi iusto itaque odio, alias assumenda suscipit necessitatibus. Nisi beatae, vel vero ex sequi incidunt, autem ipsum nesciunt tempora, modi cum est nihil sint eos.</p>
            <p>Ipsam beatae animi alias praesentium earum, a illum veniam cupiditate, tempore ad, hic laudantium eos asperiores ea rerum perspiciatis sit quae ullam soluta saepe possimus magni. Nisi mollitia deleniti doloremque.</p>
            <p>Ut voluptate illo sunt accusantium eius. Quis, accusantium corrupti explicabo aperiam expedita modi voluptas beatae voluptatum, repellendus ex in consequuntur perferendis. Molestiae earum incidunt sint dolorum placeat similique dolores asperiores?</p>
            <p>Quo, quaerat tenetur laboriosam ratione optio vitae mollitia, doloremque voluptate minus delectus soluta explicabo! Enim illo inventore distinctio repudiandae exercitationem. Dignissimos, modi. Error architecto autem, accusantium doloremque quas quis vero.</p>
            <p>Minima illum voluptate soluta provident nobis numquam ea quod nam nisi, unde hic quo placeat ipsam nulla consectetur assumenda magnam laborum harum suscipit molestias nihil maiores. Ipsum impedit autem perspiciatis.</p>
            <p>Culpa id, voluptas placeat eaque totam deserunt corporis consectetur asperiores ab, magnam ut commodi aliquid consequuntur! Aliquid saepe fuga in suscipit minima culpa. Quam explicabo voluptatibus perspiciatis ipsum molestias amet.</p>
            <p>Dolor fugiat commodi cumque corrupti doloremque quia minus ab distinctio fugit sit, nemo neque nulla eos eligendi autem excepturi doloribus beatae dolorem. Doloremque tenetur vero eveniet inventore amet sequi delectus!</p>
            <p>Harum delectus id dolore natus. At debitis rerum porro impedit. Nam harum sit deleniti facere consequuntur ipsum assumenda voluptates, quos possimus fugit temporibus nemo! Voluptatem molestias quo laborum repudiandae aspernatur.</p>
            <p>Ut eum excepturi accusamus harum soluta corrupti exercitationem itaque doloribus! Iure optio soluta ea iusto eos officia, voluptate modi quae! Ducimus excepturi dignissimos odio amet vero consequuntur est iusto omnis!</p>
            <p>Excepturi corporis praesentium vel quibusdam rerum quam reiciendis repellendus harum culpa! Eius est consequuntur esse quisquam, numquam quam, nostrum culpa repellat, nisi alias dolore labore. Molestiae quidem quaerat officiis a?</p>
            <p>Non aperiam eligendi libero officia repudiandae aliquid, nostrum recusandae architecto minima facilis voluptatum harum veritatis, nam facere deleniti pariatur assumenda. Quas earum corrupti ipsum autem necessitatibus officiis eos dolore provident.</p>
            <p>Deleniti porro facere saepe? Sint, facere! Ab adipisci corporis exercitationem ipsam facere! Autem reprehenderit amet voluptatibus, aliquid expedita corporis mollitia nihil minima porro ducimus quibusdam culpa, sint sunt facilis quae!</p>
        </div>

        <p>
            Count : <span>{count}</span>
        </p>

        <button onClick={handelIncriment}>
            +1
        </button>
        <button onClick={handelReset}>
            reset
        </button>
        <button onClick={handelDecriment}>
            -1
        </button>
    </div>
}

export default App