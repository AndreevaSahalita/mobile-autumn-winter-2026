import { useEffect, useState } from 'react';
import { View, Text, Alert, StyleSheet, ActivityIndicator } from 'react-native';
import { getPost, Post } from '../api';

export default function PostViewScreen({ route }: any) {
    const id = route.params.id as number;
    const [post, setPost] = useState<Post | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        (async () => {
            try {
                setPost(await getPost(id));
            } catch (e) {
                Alert.alert('Error', 'Failed to load post');
            } finally {
                setLoading(false);
            }
        })();
    }, [id]);

    if (loading || !post) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>{post.title}</Text>
            <Text style={styles.content}>{post.content}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    container: { flex: 1, padding: 16, backgroundColor: '#fff' },
    title: { fontSize: 20, fontWeight: '700', marginBottom: 12 },
    content: { fontSize: 16, lineHeight: 22 },
});