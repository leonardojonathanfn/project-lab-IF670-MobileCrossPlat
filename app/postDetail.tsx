import { getPostDetail, getUserDetail, getCommentsByPost } from "@/services/api";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Text, View, ScrollView } from "react-native";

export default function PostDetail() {
  const { id, userId } = useLocalSearchParams<{
    id: string;
    userId: string;
  }>();

  const [user, setUser] = useState<any>(null);
  const [post, setPost] = useState<any>(null);
  const [comments, setComments] = useState<any[]>([]);

  useEffect(() => {
    if (id) {
      getPostDetailData();
      getUserData();
      getCommentsData();
    }
  }, []);

  const getUserData = () => {
    getUserDetail(Number(userId)).then((res) => {
      if (res.status === 200) {
        setUser(res.data);
      } else {
        console.log("error user");
      }
    });
  };

  const getPostDetailData = () => {
    getPostDetail(Number(id)).then((res) => {
      if (res.status === 200) {
        setPost(res.data);
      } else {
        console.log("error post");
      }
    });
  };

  const getCommentsData = () => {
    getCommentsByPost(Number(id)).then((res) => {
      if (res.status === 200) {
        setComments(res.data);
      } else {
        console.log("error comments");
      }
    });
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      {/* Post Info */}
      <Text style={{ textAlign: "center", fontWeight: "bold", fontSize: 18 }}>
        {post?.title}
      </Text>

      <Text style={{ textAlign: "center", marginTop: 10 }}>
        {post?.body}
      </Text>

      {/* Spacer */}
      <View style={{ marginVertical: 15 }} />

      {/* User Info */}
      <Text style={{ fontWeight: "bold" }}>Post Created By</Text>
      <Text>Name: {user?.name}</Text>
      <Text>Email: {user?.email}</Text>

      {/* Spacer */}
      <View style={{ marginVertical: 20 }} />

      {/* Comments */}
      <Text style={{ fontWeight: "bold", fontSize: 16 }}>Comments</Text>

      {comments.map((comment) => (
        <View
          key={comment.id}
          style={{
            borderWidth: 1,
            marginTop: 10,
            padding: 10,
            borderRadius: 5,
          }}
        >
          <Text style={{ fontWeight: "bold" }}>{comment.name}</Text>
          <Text style={{ fontSize: 12, color: "gray" }}>
            {comment.email}
          </Text>
          <Text style={{ marginTop: 5 }}>{comment.body}</Text>
        </View>
      ))}
    </ScrollView>
  );
}