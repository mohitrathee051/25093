import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import Link from "@mui/material/Link";
import IconButton from "@mui/material/IconButton";
import DeleteIcon from "@mui/icons-material/Delete";
import Alert from "@mui/material/Alert";
import Stack from "@mui/material/Stack";

function UrlList({ urls, onDelete }) {
  const isLimitReached = urls.length >= 5;
const handleDelete = (index) => {
    if (onDelete) {
        onDelete(index);
    }
};

return (
    <Stack spacing={2}>
        {isLimitReached && (
            <Alert severity="warning">
                You have reached the maximum of 5 URLs. Please delete a previous URL
                to add a new one.
            </Alert>
        )}
        <List>
            {urls.map((item, index) => (
                <ListItem
                    key={index}
                    divider
                    secondaryAction={
                        <IconButton
                            edge="end"
                            aria-label="delete"
                            onClick={() => handleDelete(index)}
                        >
                            <DeleteIcon />
                        </IconButton>
                    }
                >
                    <ListItemText
                        primary={
                            <Link
                                href={item.shortUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                {item.shortUrl}
                            </Link>
                        }
                        secondary={item.originalUrl}
                    />
                </ListItem>
            ))}
        </List>
    </Stack>
);
}

export default UrlList;
