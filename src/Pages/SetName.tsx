import { useState, type FormEvent } from "react"
import { useNavigate } from "react-router-dom";
import { auth, db } from "../firebase";
import { doc, setDoc } from "firebase/firestore";


export default function SetName() {
    const [name, setName] = useState<string>("");
    const nav = useNavigate();

    const handleSumit = async(e: FormEvent<HTMLFormElement>)=>{
        e.preventDefault();
        const user = auth.currentUser;
        if(!user){
            alert("ログイン情報がありません。")
            return;}
        try{
            await setDoc(doc(db,"users3",user.uid),{
                name:name,
                email:user.email,
                createdAt:new Date(),
            });
            alert("ユーザー名を登録しました！");
            nav("/", {state:{name}});
        }catch(err:any){
            alert("エラー"+err.code);
        }
    }


  return (
    <div className="setname">
        <h2 className="title">ユーザー名を決めてください</h2>
        <form action="" onSubmit={(e)=>handleSumit(e)}>
            <input type="text" value={name} onChange={e=>setName(e.target.value)} />
            <input type="submit" value="決定" />
        </form>
    </div>
  )
}
