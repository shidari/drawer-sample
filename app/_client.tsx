"use client";
import { Profile } from "./api/[[...route]]/mock";

export function OmiaiProfile(props: { profile: Profile }) {
    return (<div className="flex flex-col items-center p-4 border border-gray-200 rounded-lg shadow-md w-64">
        <img
            className="w-32 h-32 rounded-full mb-4"
            src={props.profile.imageUrl}
            alt={props.profile.name}
        />
        <h2 className="text-xl font-semibold mb-2">{props.profile.name}, {props.profile.age}</h2>
        <p className="text-gray-600 mb-2">{props.profile.location}</p>
        <p className="text-gray-800 mb-4">{props.profile.bio}</p>
        <div className="flex flex-wrap gap-2">
            {props.profile.interests.map((interest, index) => (
                <span
                    key={index}
                    className="bg-blue-100 text-blue-800 text-sm font-medium px-2.5 py-0.5 rounded"
                >
                    {interest}
                </span>
            ))}
        </div>
    </div>);
}

export function OmiaiMatchProfile(props: { profiles: Profile[] }) {
    return (<div className="grid grid-cols-2 gap-4">
        {props.profiles.map((profile) => (
            <OmiaiProfile key={profile.id} profile={profile} />
        ))}
    </div>);
}
import { Button } from "@/components/ui/button"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer"
import { useState } from "react";

export function DrawerDemo({ profile, onClose }: { profile: Profile, onClose: () => void }) {
  return (
    <Drawer open={!!profile} direction="right" onClose={onClose}>
      <DrawerContent>
        <div className="mx-auto w-full max-w-sm">
          <DrawerHeader>
            <DrawerTitle>{profile.name}のプロフィール</DrawerTitle>
            <DrawerDescription>{profile.age}歳 • {profile.gender === "male" ? "男性" : "女性"} • {profile.location}</DrawerDescription>
          </DrawerHeader>
          <div className="p-4 pb-0">
            <div className="flex flex-col items-center space-y-4">
              <div className="h-48 w-48 rounded-full bg-gradient-to-br from-blue-200 to-indigo-200 flex items-center justify-center">
                <span className="text-6xl font-bold text-white">{profile.name.charAt(0)}</span>
              </div>
              
              <div className="w-full">
                <h3 className="font-semibold text-gray-800 mb-2">自己紹介</h3>
                <p className="text-gray-700 text-sm">{profile.bio}</p>
              </div>

              <div className="w-full">
                <h3 className="font-semibold text-gray-800 mb-2">趣味・興味</h3>
                <div className="flex flex-wrap gap-2">
                  {profile.interests.map((interest, i) => (
                    <span key={i} className="rounded-full bg-purple-100 px-3 py-1 text-sm text-purple-700">
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <DrawerFooter>
            <Button>いいね！を送る</Button>
            <DrawerClose asChild>
              <Button variant="outline">閉じる</Button>
            </DrawerClose>
          </DrawerFooter>
        </div>
      </DrawerContent>
    </Drawer>
  )
}


export function OmiaiClient(props:{ initialProfile: Profile,initialMatches: Profile[] }) {
    const { initialProfile: profile, initialMatches: matches } = props;
    const [selectedProfile, setSelectedProfile] = useState<Profile | undefined>(undefined);
    return (    
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 p-8">
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-8 text-4xl font-bold text-gray-800">マッチングアプリ</h1>
        
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* 左側: メインプロフィール */}
          <div className="rounded-2xl bg-white p-6 shadow-lg">
            <h2 className="mb-4 text-2xl font-semibold text-gray-800">あなたのプロフィール</h2>
            <div className="space-y-4">
              <div className="relative h-96 w-full overflow-hidden rounded-xl bg-gradient-to-br from-pink-200 to-purple-200 flex items-center justify-center">
                <span className="text-6xl font-bold text-white">{profile.name.charAt(0)}</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900">{profile.name}</h3>
                <p className="text-gray-600">{profile.age}歳 • {profile.gender === "male" ? "男性" : "女性"} • {profile.location}</p>
              </div>
              <p className="text-gray-700">{profile.bio}</p>
              <div>
                <h4 className="mb-2 font-semibold text-gray-800">趣味・興味</h4>
                <div className="flex flex-wrap gap-2">
                  {profile.interests.map((interest, i) => (
                    <span key={i} className="rounded-full bg-pink-100 px-3 py-1 text-sm text-pink-700">
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 右側: マッチング候補 */}
          <div className="rounded-2xl bg-white p-6 shadow-lg">
            <h2 className="mb-4 text-2xl font-semibold text-gray-800">マッチング候補 ({matches.length})</h2>
            <div className="space-y-4 overflow-y-auto" style={{ maxHeight: "calc(100vh - 200px)" }}>
              {matches.map((match) => (
                <div key={match.id} className="rounded-xl border border-gray-200 p-4 transition-all hover:border-pink-300 hover:shadow-md" onClick={() => setSelectedProfile(match)}>
                  <div className="flex gap-4">
                    <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-lg bg-gradient-to-br from-blue-200 to-indigo-200 flex items-center justify-center">
                      <span className="text-3xl font-bold text-white">{match.name.charAt(0)}</span>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-900">{match.name}</h3>
                      <p className="text-sm text-gray-600">{match.age}歳 • {match.gender === "male" ? "男性" : "女性"} • {match.location}</p>
                      <p className="mt-2 text-sm text-gray-700">{match.bio}</p>
                      <div className="mt-2 flex flex-wrap gap-1">
                        {match.interests.slice(0, 3).map((interest, i) => (
                          <span key={i} className="rounded-full bg-purple-100 px-2 py-0.5 text-xs text-purple-700">
                            {interest}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      {selectedProfile && <DrawerDemo profile={selectedProfile} onClose={() => setSelectedProfile(undefined)} />}
    </div>
    );
}